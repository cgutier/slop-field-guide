#!/usr/bin/env python3
"""Zero-dependency E2E test suite for the Slop Field Guide.

Covers:
  1. Data, specimen & build integrity (data/patterns.json, specimens/, index.html, data.js, LEXICON.md)
  2. CLI E2E (bin/slop via real subprocesses)
  3. MCP server E2E (bin/slop mcp over real stdio JSON-RPC 2.0)

Run with:
  python3 tools/test.py
  python3 tools/test.py -v
"""
import concurrent.futures
import importlib.util
import json
import os
import pathlib
import re
import subprocess
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
SLOP_BIN = ROOT / "bin" / "slop"
DATA_PATH = ROOT / "data" / "patterns.json"
BUILD_PY = ROOT / "tools" / "build.py"


def load_data():
    return json.loads(DATA_PATH.read_text(encoding="utf-8"))


def load_build_module():
    prev = sys.dont_write_bytecode
    sys.dont_write_bytecode = True
    try:
        spec = importlib.util.spec_from_file_location("slop_build", BUILD_PY)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        return mod
    finally:
        sys.dont_write_bytecode = prev


def run_slop(*args, direct=False):
    cmd = [str(SLOP_BIN), *args] if direct else [sys.executable, str(SLOP_BIN), *args]
    return subprocess.run(cmd, cwd=ROOT, text=True, capture_output=True, timeout=10)


def run_slop_many(arg_lists):
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        return list(pool.map(lambda a: run_slop(*a), arg_lists))


class DataAndBuildTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = load_data()
        cls.patterns = cls.data["patterns"]
        cls.groups = cls.data["groups"]
        cls.by_id = {p["id"]: p for p in cls.patterns}

    def test_patterns_schema_and_referential_integrity(self):
        self.assertTrue(self.data.get("name"))
        self.assertGreater(len(self.patterns), 0)
        self.assertGreater(len(self.groups), 0)

        ids = [p["id"] for p in self.patterns]
        self.assertEqual(len(ids), len(set(ids)), "Duplicate pattern ids found")

        group_ids = [g["id"] for g in self.groups]
        self.assertEqual(len(group_ids), len(set(group_ids)), "Duplicate group ids found")
        group_id_set = set(group_ids)

        app_js = (ROOT / "app.js").read_text(encoding="utf-8")
        ui_media = set(re.findall(r"\{\s*id:\s*'([^']+)',\s*label:", app_js)) - {"all"}

        required_str = ("id", "name", "group", "tell", "spot", "why", "instead", "source", "source_author")
        for p in self.patterns:
            pid = p["id"]
            self.assertRegex(pid, r"^[a-z0-9]+(?:-[a-z0-9]+)*$", f"Non-slug pattern id: {pid}")
            for field in required_str:
                val = p.get(field)
                self.assertIsInstance(val, str, f"{pid}.{field} must be a string")
                self.assertTrue(val.strip(), f"{pid}.{field} must be non-empty")

            self.assertIn(p["group"], group_id_set, f"{pid} references unknown group {p['group']}")
            self.assertTrue(p["source"].startswith("https://"), f"{pid}.source must be https: {p['source']}")

            media = p.get("media")
            self.assertIsInstance(media, list)
            self.assertGreater(len(media), 0, f"{pid}.media must be non-empty")
            self.assertEqual(len(media), len(set(media)), f"{pid}.media has duplicates")
            for m in media:
                self.assertIn(m, ui_media, f"{pid} uses medium {m!r} missing from app.js MEDIA")

            related = p.get("related")
            self.assertIsInstance(related, list)
            self.assertEqual(len(related), len(set(related)), f"{pid}.related has duplicates")
            for r in related:
                self.assertIn(r, self.by_id, f"{pid}.related references unknown pattern {r!r}")
                self.assertNotEqual(r, pid, f"{pid}.related references itself")

    def test_group_membership_is_exact_partition(self):
        grouped_items = []
        for g in self.groups:
            for field in ("id", "name", "blurb"):
                self.assertIsInstance(g.get(field), str)
                self.assertTrue(g[field].strip(), f"group {g.get('id')}.{field} must be non-empty")
            items = g.get("items")
            self.assertIsInstance(items, list)
            self.assertGreater(len(items), 0, f"group {g['id']} has no items")
            self.assertEqual(len(items), len(set(items)), f"group {g['id']} has duplicate items")
            for pid in items:
                self.assertIn(pid, self.by_id, f"group {g['id']} lists unknown pattern {pid!r}")
                self.assertEqual(
                    self.by_id[pid]["group"],
                    g["id"],
                    f"pattern {pid!r} has group={self.by_id[pid]['group']!r} but is listed under {g['id']!r}",
                )
            grouped_items.extend(items)

        self.assertEqual(len(grouped_items), len(set(grouped_items)), "Pattern appears in multiple groups")
        self.assertEqual(set(grouped_items), set(self.by_id), "Groups do not match patterns 1:1")

    def test_specimens_match_patterns_and_index_loads_all_scripts(self):
        spec_dir = ROOT / "specimens"
        spec_files = sorted(spec_dir.glob("*.js"))
        self.assertIn(spec_dir / "_base.js", spec_files)

        base_css = (spec_dir / "_base.js").read_text(encoding="utf-8")
        defined_tells = set(re.findall(r'\[data-tell="([^"]+)"\]', base_css))
        self.assertTrue(defined_tells, "No data-tell modes found in specimens/_base.js")

        registered = []
        used_tells = set()
        for sf in spec_files:
            if sf.name == "_base.js":
                continue
            text = sf.read_text(encoding="utf-8")
            registered.extend(re.findall(r"specimen\(\s*['\"]([^'\"]+)['\"]", text))
            used_tells.update(re.findall(r"data-tell=[\"']([^\"']+)[\"']", text))

        self.assertEqual(len(registered), len(set(registered)), "Duplicate specimen registrations found")
        self.assertEqual(set(registered), set(self.by_id), "Specimens and patterns.json must match 1:1")
        self.assertTrue(
            used_tells.issubset(defined_tells),
            f"Unknown data-tell values used: {sorted(used_tells - defined_tells)}",
        )

        index_html = (ROOT / "index.html").read_text(encoding="utf-8")
        scripts = re.findall(r'<script\s+src="([^"]+)"', index_html)
        expected_spec_scripts = {f"specimens/{sf.name}" for sf in spec_files}
        loaded_spec_scripts = {s for s in scripts if s.startswith("specimens/")}
        self.assertEqual(loaded_spec_scripts, expected_spec_scripts)
        self.assertEqual(scripts[0], "data.js")
        self.assertEqual(scripts[1], "specimens/_base.js")
        self.assertEqual(scripts[-1], "app.js")

    def test_generated_files_match_build_output(self):
        build_mod = load_build_module()
        expected_data_js = (
            "// Generated by tools/build.py from data/patterns.json. Do not edit by hand.\n"
            f"window.SLOP_DATA = {json.dumps(self.data, ensure_ascii=False)};\n"
        )
        expected_lexicon = build_mod.lexicon_md(self.data)

        self.assertEqual(
            (ROOT / "data.js").read_text(encoding="utf-8"),
            expected_data_js,
            "data.js is out of sync with data/patterns.json (run: python3 tools/build.py)",
        )
        self.assertEqual(
            (ROOT / "LEXICON.md").read_text(encoding="utf-8"),
            expected_lexicon,
            "LEXICON.md is out of sync with data/patterns.json (run: python3 tools/build.py)",
        )

    def test_docs_and_meta_pattern_count(self):
        n = str(len(self.patterns))
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        index_html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn(f"{n} patterns", readme)
        self.assertIn(f"{n} patterns", index_html)


class CLITests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = load_data()
        cls.patterns = cls.data["patterns"]
        cls.groups = cls.data["groups"]
        cls.by_id = {p["id"]: p for p in cls.patterns}
        cls.ordered_ids = [pid for g in cls.groups for pid in g["items"]]

    def test_executable_version_and_help(self):
        self.assertTrue(os.access(SLOP_BIN, os.X_OK), "bin/slop must be executable")

        v_direct = run_slop("--version", direct=True)
        self.assertEqual(v_direct.returncode, 0)
        version = v_direct.stdout.strip()
        self.assertRegex(version, r"^\d+\.\d+\.\d+$")

        for r in run_slop_many([("-v",), ("version",)]):
            self.assertEqual(r.returncode, 0)
            self.assertEqual(r.stdout.strip(), version)
            self.assertEqual(r.stderr, "")

        for r in run_slop_many([(), ("help",), ("--help",)]):
            self.assertEqual(r.returncode, 0)
            self.assertIn("usage: slop", r.stdout)
            for cmd in ("list", "groups", "show", "search", "brief", "lexicon", "open", "mcp"):
                self.assertIn(cmd, r.stdout)

    def test_groups_text_and_json(self):
        r_txt = run_slop("groups")
        self.assertEqual(r_txt.returncode, 0)
        lines = r_txt.stdout.strip().splitlines()
        self.assertEqual(len(lines), len(self.groups))
        for line, g in zip(lines, self.groups):
            self.assertTrue(line.startswith(g["id"]))
            self.assertIn(f"{g['name']} ({len(g['items'])})", line)
            self.assertIn(g["blurb"], line)

        r_json = run_slop("groups", "--json")
        self.assertEqual(r_json.returncode, 0)
        self.assertEqual(json.loads(r_json.stdout), self.groups)

    def test_list_all_filters_and_json(self):
        r_all = run_slop("list", "--json")
        self.assertEqual(r_all.returncode, 0)
        items = json.loads(r_all.stdout)
        self.assertEqual([p["id"] for p in items], self.ordered_ids)
        self.assertEqual(set(items[0].keys()), {"id", "name", "group", "media", "tell"})

        r_txt = run_slop("list")
        self.assertEqual(r_txt.returncode, 0)
        self.assertEqual(len(r_txt.stdout.strip().splitlines()), len(self.patterns))
        self.assertIn("eyebrows", r_txt.stdout)

        ornament_ids = next(g["items"] for g in self.groups if g["id"] == "ornaments")
        for flag in (("-g", "ornaments"), ("--group", "Labels & ornaments")):
            r = run_slop("list", *flag, "--json")
            self.assertEqual(r.returncode, 0)
            self.assertEqual([p["id"] for p in json.loads(r.stdout)], ornament_ids)

        r_writing = run_slop("list", "-m", "writing", "--json")
        self.assertEqual(r_writing.returncode, 0)
        writing = json.loads(r_writing.stdout)
        self.assertGreater(len(writing), 0)
        self.assertTrue(all("Text" in p["media"] for p in writing))

        r_slides = run_slop("list", "--medium", "slides & docs", "--json")
        self.assertEqual(r_slides.returncode, 0)
        slides = json.loads(r_slides.stdout)
        self.assertGreater(len(slides), 0)
        self.assertTrue(all("Slides/docs" in p["media"] for p in slides))

        r_combo = run_slop("list", "-g", "ornaments", "-m", "web", "--json")
        self.assertEqual(r_combo.returncode, 0)
        combo = json.loads(r_combo.stdout)
        self.assertGreater(len(combo), 0)
        self.assertTrue(all(p["group"] == "ornaments" and "Web design" in p["media"] for p in combo))

        r_empty_txt = run_slop("list", "-g", "motion", "-m", "code")
        self.assertEqual(r_empty_txt.returncode, 0)
        self.assertEqual(r_empty_txt.stdout.strip(), "No patterns match.")

        r_empty_json = run_slop("list", "-g", "motion", "-m", "code", "--json")
        self.assertEqual(r_empty_json.returncode, 0)
        self.assertEqual(json.loads(r_empty_json.stdout), [])

    def test_search_keywords_and_filters(self):
        r = run_slop("search", "button", "arrow", "--json")
        self.assertEqual(r.returncode, 0)
        found = json.loads(r.stdout)
        found_ids = [p["id"] for p in found]
        self.assertIn("arrows-on-every-button", found_ids)
        for p in found:
            full = self.by_id[p["id"]]
            hay = " ".join([full["name"], full["tell"], full["spot"], full["why"], full["instead"]]).lower()
            self.assertIn("button", hay)
            self.assertIn("arrow", hay)

        r_filtered = run_slop("search", "-g", "surface", "gradient", "--json")
        self.assertEqual(r_filtered.returncode, 0)
        surf = json.loads(r_filtered.stdout)
        self.assertIn("gradient-backgrounds", [p["id"] for p in surf])
        self.assertTrue(all(p["group"] == "surface" for p in surf))

        r_none = run_slop("search", "zzznonexistenttoken")
        self.assertEqual(r_none.returncode, 0)
        self.assertEqual(r_none.stdout.strip(), "No patterns match.")

        r_empty_query = run_slop("search", "--json")
        self.assertEqual(r_empty_query.returncode, 0)
        self.assertEqual(len(json.loads(r_empty_query.stdout)), len(self.patterns))

    def test_show_resolution_formatting_and_deduplication(self):
        r = run_slop("show", "eyebrows")
        self.assertEqual(r.returncode, 0)
        for snippet in (
            "## Eyebrows",
            "`eyebrows` | Labels & ornaments |",
            "**The tell:**",
            "**How to spot it:**",
            "**Why it reads as slop:**",
            "**Instead:**",
            "**Often shows up with:**",
            "Source:",
        ):
            self.assertIn(snippet, r.stdout)

        r_multi = run_slop("show", "eyebrows", "made up stats")
        self.assertEqual(r_multi.returncode, 0)
        self.assertIn("\n\n---\n\n", r_multi.stdout)
        self.assertIn("## Eyebrows", r_multi.stdout)
        self.assertIn("## Made-up stats", r_multi.stdout)

        r_dedup = run_slop("show", "tags-pills", "eyebrow", "Tags & pills", "--json")
        self.assertEqual(r_dedup.returncode, 0)
        parsed = json.loads(r_dedup.stdout)
        self.assertEqual([p["id"] for p in parsed], ["tags-pills", "eyebrows"])

    def test_brief_single_multiple_and_deduplication(self):
        r_one = run_slop("brief", "eyebrows")
        self.assertEqual(r_one.returncode, 0)
        self.assertTrue(r_one.stdout.startswith("Fix this AI slop pattern"))
        self.assertIn("## Eyebrows\n", r_one.stdout)
        self.assertIn("- The tell:", r_one.stdout)
        self.assertIn("- How to spot it:", r_one.stdout)
        self.assertIn("- Instead:", r_one.stdout)

        r_two = run_slop("brief", "eyebrows", "tags-pills")
        self.assertEqual(r_two.returncode, 0)
        self.assertTrue(r_two.stdout.startswith("Fix these 2 AI slop patterns"))
        self.assertIn("Don't swap one listed pattern for another.", r_two.stdout)
        self.assertLess(r_two.stdout.index("## Eyebrows"), r_two.stdout.index("## Tags & pills"))

        r_dedup = run_slop("brief", "eyebrows", "Eyebrows")
        self.assertEqual(r_dedup.returncode, 0)
        self.assertEqual(r_dedup.stdout, r_one.stdout)

    def test_lexicon_full_and_single_group(self):
        r_full = run_slop("lexicon")
        self.assertEqual(r_full.returncode, 0)
        self.assertEqual(r_full.stdout, (ROOT / "LEXICON.md").read_text(encoding="utf-8"))

        r_grp = run_slop("lexicon", "-g", "motion")
        self.assertEqual(r_grp.returncode, 0)
        self.assertTrue(r_grp.stdout.startswith("# Motion\n\n"))
        motion_ids = next(g["items"] for g in self.groups if g["id"] == "motion")
        for pid in motion_ids:
            self.assertIn(f"## {self.by_id[pid]['name']}", r_grp.stdout)
        self.assertNotIn("## Eyebrows", r_grp.stdout)

    def test_cli_error_cases(self):
        bad_usage = [
            ("not-a-command",),
            ("list", "--not-a-flag"),
            ("list", "-g"),
            ("show",),
            ("brief",),
        ]
        for bad_args, r in zip(bad_usage, run_slop_many(bad_usage)):
            self.assertEqual(r.returncode, 2, f"Expected argparse exit 2 for {bad_args}")
            self.assertTrue(r.stderr.strip())

        cases = [
            (("show", "does-not-exist"), "No pattern matches"),
            (("show", ""), "cannot be empty"),
            (("show", "the word"), "matches several patterns"),
            (("list", "-g", "no-such-group"), "No group matches"),
            (("list", "-g", "o"), "matches several groups"),
            (("list", "-m", "no-such-medium"), "No medium matches"),
            (("list", "-m", "d"), "matches several media"),
            (("lexicon", "-g", "nope"), "No group matches"),
            # Invalid/ambiguous ids on `open` must fail before launching any GUI.
            (("open", "does-not-exist"), "No pattern matches"),
            (("open", "the", "word"), "matches several patterns"),
        ]
        for (args, expected_err), r in zip(cases, run_slop_many([c[0] for c in cases])):
            self.assertEqual(r.returncode, 1, f"Expected exit 1 for {args}")
            self.assertEqual(r.stdout, "")
            self.assertIn(expected_err, r.stderr)


class MCPServerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = load_data()
        cls.patterns = cls.data["patterns"]
        cls.groups = cls.data["groups"]
        cls.by_id = {p["id"]: p for p in cls.patterns}
        cls.proc = subprocess.Popen(
            [sys.executable, str(SLOP_BIN), "mcp"],
            cwd=ROOT,
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )
        cls._next_id = 1

    @classmethod
    def tearDownClass(cls):
        cls.proc.stdin.close()
        stderr = cls.proc.stderr.read()
        rc = cls.proc.wait(timeout=5)
        cls.proc.stdout.close()
        cls.proc.stderr.close()
        if rc != 0 or stderr:
            raise AssertionError(f"MCP server exited with rc={rc}, stderr={stderr!r}")

    def send_raw(self, line):
        self.proc.stdin.write(line + "\n")
        self.proc.stdin.flush()

    def read_msg(self):
        line = self.proc.stdout.readline()
        self.assertTrue(line, "MCP server closed stdout unexpectedly")
        return json.loads(line)

    def rpc(self, method, params=None, *, req_id=None):
        if req_id is None:
            req_id = type(self)._next_id
            type(self)._next_id += 1
        req = {"jsonrpc": "2.0", "id": req_id, "method": method}
        if params is not None:
            req["params"] = params
        self.send_raw(json.dumps(req))
        resp = self.read_msg()
        self.assertEqual(resp.get("jsonrpc"), "2.0")
        self.assertEqual(resp.get("id"), req_id)
        return resp

    def call_tool(self, name, arguments=None, *, omit_arguments=False):
        params = {"name": name}
        if not omit_arguments:
            params["arguments"] = arguments
        resp = self.rpc("tools/call", params)
        self.assertIn("result", resp, f"Expected tool result, got {resp}")
        return resp["result"]

    def test_protocol_handshake_notifications_and_errors(self):
        init = self.rpc("initialize", {"protocolVersion": "2025-06-18", "clientInfo": {"name": "test"}})
        res = init["result"]
        self.assertEqual(res["protocolVersion"], "2025-06-18")
        self.assertIn("tools", res["capabilities"])
        self.assertIn("resources", res["capabilities"])
        self.assertEqual(res["serverInfo"]["name"], "slop-field-guide")
        self.assertIn(f"{len(self.patterns)} patterns", res["instructions"])

        # Notifications (no id) and blank lines must produce no output.
        self.send_raw("")
        self.send_raw(json.dumps({"jsonrpc": "2.0", "method": "notifications/initialized"}))
        ping = self.rpc("ping", req_id=0)
        self.assertEqual(ping["result"], {})

        self.assertEqual(self.rpc("prompts/list")["result"], {"prompts": []})
        self.assertEqual(self.rpc("resources/templates/list")["result"], {"resourceTemplates": []})

        # Malformed JSON -> -32700 Parse error, server stays alive.
        self.send_raw("{not valid json")
        parse_err = self.read_msg()
        self.assertIsNone(parse_err["id"])
        self.assertEqual(parse_err["error"]["code"], -32700)

        # Valid non-object JSON -> -32600 Invalid Request, server stays alive.
        self.send_raw("[]")
        req_err = self.read_msg()
        self.assertIsNone(req_err["id"])
        self.assertEqual(req_err["error"]["code"], -32600)

        # Non-object params -> -32602 Invalid params.
        params_err = self.rpc("ping", [1, 2])
        self.assertEqual(params_err["error"]["code"], -32602)

        # Unknown method -> -32601 Method not found.
        unknown = self.rpc("no/such/method")
        self.assertEqual(unknown["error"]["code"], -32601)

    def test_tools_list_schema_and_annotations(self):
        tools = self.rpc("tools/list")["result"]["tools"]
        by_name = {t["name"]: t for t in tools}
        expected_names = {
            "search_slop_patterns",
            "get_slop_pattern",
            "get_slop_lexicon",
            "slop_fix_brief",
            "open_in_slop_guide",
        }
        self.assertEqual(set(by_name), expected_names)

        for name, tool in by_name.items():
            self.assertTrue(tool.get("title"))
            self.assertTrue(tool.get("description"))
            self.assertEqual(tool["inputSchema"]["type"], "object")
            ann = tool["annotations"]
            self.assertIs(ann["openWorldHint"], False)
            self.assertIs(ann["readOnlyHint"], name != "open_in_slop_guide")

        group_ids = [g["id"] for g in self.groups]
        media = sorted({m for p in self.patterns for m in p["media"]})
        search_props = by_name["search_slop_patterns"]["inputSchema"]["properties"]
        self.assertEqual(search_props["group"]["enum"], group_ids)
        self.assertEqual(search_props["medium"]["enum"], media)
        self.assertEqual(by_name["get_slop_lexicon"]["inputSchema"]["properties"]["group"]["enum"], group_ids)
        self.assertIn("ids", by_name["get_slop_pattern"]["inputSchema"]["required"])
        self.assertIn("ids", by_name["slop_fix_brief"]["inputSchema"]["required"])

    def test_tool_search_slop_patterns(self):
        all_res = self.call_tool("search_slop_patterns", omit_arguments=True)
        self.assertNotIn("isError", all_res)
        payload = json.loads(all_res["content"][0]["text"])
        self.assertEqual(payload["count"], len(self.patterns))
        self.assertEqual(len(payload["patterns"]), len(self.patterns))

        filtered = self.call_tool(
            "search_slop_patterns",
            {"query": "button arrow", "group": "ornaments", "medium": "UI copy"},
        )
        self.assertNotIn("isError", filtered)
        f_payload = json.loads(filtered["content"][0]["text"])
        self.assertGreater(f_payload["count"], 0)
        self.assertIn("arrows-on-every-button", [p["id"] for p in f_payload["patterns"]])

        bad = self.call_tool("search_slop_patterns", {"group": "no-such-group"})
        self.assertIs(bad.get("isError"), True)
        self.assertIn("No group matches", bad["content"][0]["text"])

    def test_tool_get_slop_pattern(self):
        res = self.call_tool("get_slop_pattern", {"ids": ["eyebrows", "Made-up stats", "eyebrow"]})
        self.assertNotIn("isError", res)
        text = res["content"][0]["text"]
        self.assertEqual(text.count("\n\n---\n\n"), 1, "Duplicate ids should be deduplicated")
        self.assertIn("## Eyebrows", text)
        self.assertIn("## Made-up stats", text)

        for bad_args, snippet in (
            ({}, "Provide at least one"),
            ({"ids": []}, "Provide at least one"),
            ({"ids": ["does-not-exist"]}, "search_slop_patterns"),
            ({"ids": ["the word"]}, "matches several patterns"),
        ):
            err = self.call_tool("get_slop_pattern", bad_args)
            self.assertIs(err.get("isError"), True)
            self.assertIn(snippet, err["content"][0]["text"])

    def test_tool_get_slop_lexicon(self):
        full = self.call_tool("get_slop_lexicon", {})
        self.assertNotIn("isError", full)
        self.assertEqual(full["content"][0]["text"], (ROOT / "LEXICON.md").read_text(encoding="utf-8"))

        motion = self.call_tool("get_slop_lexicon", {"group": "motion"})
        self.assertNotIn("isError", motion)
        text = motion["content"][0]["text"]
        self.assertTrue(text.startswith("# Motion\n\n"))
        self.assertIn("## Fade-up on scroll", text)
        self.assertNotIn("## Eyebrows", text)

        bad = self.call_tool("get_slop_lexicon", {"group": "unknown"})
        self.assertIs(bad.get("isError"), True)

    def test_tool_slop_fix_brief(self):
        single = self.call_tool("slop_fix_brief", {"ids": ["eyebrows"]})
        self.assertNotIn("isError", single)
        self.assertTrue(single["content"][0]["text"].startswith("Fix this AI slop pattern"))

        multi = self.call_tool("slop_fix_brief", {"ids": ["eyebrows", "tags-pills", "Eyebrows"]})
        self.assertNotIn("isError", multi)
        text = multi["content"][0]["text"]
        self.assertTrue(text.startswith("Fix these 2 AI slop patterns"))
        self.assertIn("## Eyebrows", text)
        self.assertIn("## Tags & pills", text)

        bad = self.call_tool("slop_fix_brief", {"ids": []})
        self.assertIs(bad.get("isError"), True)

    def test_tool_error_paths_and_open_invalid_id(self):
        unknown = self.call_tool("not_a_real_tool", {})
        self.assertIs(unknown.get("isError"), True)
        self.assertIn("Unknown tool", unknown["content"][0]["text"])

        for bad_args in (["not-an-object"], []):
            err = self.call_tool("search_slop_patterns", bad_args)
            self.assertIs(err.get("isError"), True)
            self.assertIn("JSON object", err["content"][0]["text"])

        # Invalid/ambiguous/blank ids must error without invoking open_app / GUI.
        for bad_id, snippet in (
            ("nonexistent-pattern", "search_slop_patterns"),
            ("   ", "cannot be empty"),
            ("the word", "matches several patterns"),
        ):
            err = self.call_tool("open_in_slop_guide", {"id": bad_id})
            self.assertIs(err.get("isError"), True)
            self.assertIn(snippet, err["content"][0]["text"])

    def test_resources_list_and_read(self):
        res_list = self.rpc("resources/list")["result"]["resources"]
        uris = [r["uri"] for r in res_list]
        self.assertEqual(len(res_list), len(self.patterns) + 1)
        self.assertEqual(uris[0], "slop://lexicon")
        self.assertEqual(set(uris[1:]), {f"slop://pattern/{p['id']}" for p in self.patterns})
        self.assertTrue(all(r["mimeType"] == "text/markdown" for r in res_list))

        lex = self.rpc("resources/read", {"uri": "slop://lexicon"})["result"]["contents"]
        self.assertEqual(len(lex), 1)
        self.assertEqual(lex[0]["uri"], "slop://lexicon")
        self.assertEqual(lex[0]["mimeType"], "text/markdown")
        self.assertEqual(lex[0]["text"], (ROOT / "LEXICON.md").read_text(encoding="utf-8"))

        pat = self.rpc("resources/read", {"uri": "slop://pattern/eyebrows"})["result"]["contents"]
        self.assertEqual(len(pat), 1)
        self.assertEqual(pat[0]["uri"], "slop://pattern/eyebrows")
        self.assertIn("## Eyebrows", pat[0]["text"])

        for bad_uri in ("slop://unknown", "slop://pattern/does-not-exist", "slop://pattern/", "slop://pattern/extra/eyebrows"):
            err = self.rpc("resources/read", {"uri": bad_uri})
            self.assertEqual(err["error"]["code"], -32602)


if __name__ == "__main__":
    unittest.main()
