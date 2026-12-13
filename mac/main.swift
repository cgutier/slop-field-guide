// Slop Field Guide: a native macOS shell around the web app in Contents/Resources/web.
// No server: pages load straight from the bundle. Links to the web open in the default browser.
// Deep links: slopguide://pattern/<id> opens a pattern (used by `slop open`).
import Cocoa
import WebKit

final class AppDelegate: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler, NSMenuItemValidation {
    var window: NSWindow!
    var webView: WKWebView!
    var loaded = false
    var pendingPattern: String?

    func applicationDidFinishLaunching(_ note: Notification) {
        buildMenu()

        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()          // keeps spotted marks and settings between launches
        config.userContentController.add(self, name: "slop")
        config.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs")
        config.userContentController.addUserScript(WKUserScript(
            source: "document.documentElement.classList.add('in-app')",
            injectionTime: .atDocumentStart, forMainFrameOnly: true))

        webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.setValue(false, forKey: "drawsBackground")
        webView.allowsMagnification = true

        window = NSWindow(
            contentRect: NSRect(x: 0, y: 0, width: 1360, height: 880),
            styleMask: [.titled, .closable, .miniaturizable, .resizable, .fullSizeContentView],
            backing: .buffered, defer: false)
        window.title = "Slop Field Guide"
        window.titleVisibility = .hidden
        window.titlebarAppearsTransparent = true
        window.backgroundColor = NSColor(name: nil) { appearance in
            appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
                ? NSColor(srgbRed: 0x12 / 255.0, green: 0x14 / 255.0, blue: 0x18 / 255.0, alpha: 1)   // --side, dark
                : NSColor(srgbRed: 0xef / 255.0, green: 0xf1 / 255.0, blue: 0xf4 / 255.0, alpha: 1)   // --side, light
        }
        window.minSize = NSSize(width: 760, height: 520)
        // The page draws under the transparent titlebar; this strip keeps the window draggable there.
        let container = NSView()
        webView.frame = container.bounds
        webView.autoresizingMask = [.width, .height]
        container.addSubview(webView)
        let strip = DragStrip(frame: NSRect(x: 0, y: 0, width: 100, height: 28))
        strip.translatesAutoresizingMaskIntoConstraints = false
        container.addSubview(strip)
        NSLayoutConstraint.activate([
            strip.topAnchor.constraint(equalTo: container.topAnchor),
            strip.leadingAnchor.constraint(equalTo: container.leadingAnchor),
            strip.trailingAnchor.constraint(equalTo: container.trailingAnchor),
            strip.heightAnchor.constraint(equalToConstant: 28),
        ])
        window.contentView = container
        window.center()
        window.setFrameAutosaveName("SlopFieldGuideMain")
        window.tabbingMode = .disallowed
        applyTheme(UserDefaults.standard.string(forKey: "theme") ?? "auto")

        let web = Bundle.main.resourceURL!.appendingPathComponent("web", isDirectory: true)
        webView.loadFileURL(web.appendingPathComponent("index.html"), allowingReadAccessTo: web)

        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }

    // slopguide://pattern/<id>
    func application(_ application: NSApplication, open urls: [URL]) {
        for url in urls where url.scheme == "slopguide" {
            let parts = url.pathComponents.filter { $0 != "/" }
            let id = url.host == "pattern" ? parts.first : nil
            if loaded { openPattern(id) } else { pendingPattern = id ?? "" }
        }
        window?.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
    }

    func openPattern(_ id: String?) {
        guard let id, !id.isEmpty else { return }
        let safe = id.filter { $0.isLetter || $0.isNumber || $0 == "-" }
        webView.evaluateJavaScript("window.slopGuide && window.slopGuide.open('\(safe)')")
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        loaded = true
        if let p = pendingPattern { pendingPattern = nil; openPattern(p) }
    }

    // Keep the app on its own pages; everything else opens outside.
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url else { return decisionHandler(.cancel) }
        let web = Bundle.main.resourceURL!.appendingPathComponent("web").path
        if url.isFileURL && url.path.hasPrefix(web) && url.lastPathComponent == "index.html" {
            return decisionHandler(.allow)
        }
        if action.navigationType == .linkActivated || action.targetFrame == nil {
            NSWorkspace.shared.open(url)
            return decisionHandler(.cancel)
        }
        decisionHandler(url.isFileURL ? .allow : .cancel)
    }

    // target="_blank" links
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url { NSWorkspace.shared.open(url) }
        return nil
    }

    // Messages from the page: {type: "copy", text}
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any], let type = body["type"] as? String else { return }
        if type == "copy", let text = body["text"] as? String {
            NSPasteboard.general.clearContents()
            NSPasteboard.general.setString(text, forType: .string)
        }
        if type == "theme", let value = body["value"] as? String {
            UserDefaults.standard.set(value, forKey: "theme")
            applyTheme(value)
        }
    }

    // Window chrome follows the page's theme: auto (system), light or dark.
    var currentTheme = "auto"
    func applyTheme(_ theme: String) {
        currentTheme = theme
        switch theme {
        case "light": NSApp.appearance = NSAppearance(named: .aqua)
        case "dark": NSApp.appearance = NSAppearance(named: .darkAqua)
        default: NSApp.appearance = nil
        }
    }

    @objc func pickTheme(_ sender: NSMenuItem) {
        guard let theme = sender.representedObject as? String else { return }
        webView.evaluateJavaScript("window.slopGuide && window.slopGuide.setTheme('\(theme)')")
    }

    func validateMenuItem(_ item: NSMenuItem) -> Bool {
        if item.action == #selector(pickTheme(_:)) {
            item.state = (item.representedObject as? String) == currentTheme ? .on : .off
        }
        return true
    }

    @objc func focusSearch(_ sender: Any?) { webView.evaluateJavaScript("window.slopGuide && window.slopGuide.search()") }
    @objc func toggleTell(_ sender: Any?) { webView.evaluateJavaScript("window.slopGuide && window.slopGuide.toggleTell()") }
    @objc func revealLexicon(_ sender: Any?) {
        let lex = Bundle.main.resourceURL!.appendingPathComponent("web/LEXICON.md")
        NSWorkspace.shared.open(lex)
    }

    func buildMenu() {
        let main = NSMenu()
        func add(_ title: String, _ build: (NSMenu) -> Void) {
            let item = NSMenuItem(); let menu = NSMenu(title: title)
            build(menu); item.submenu = menu; main.addItem(item)
        }
        add("Slop Field Guide") { m in
            m.addItem(withTitle: "About Slop Field Guide", action: #selector(NSApplication.orderFrontStandardAboutPanel(_:)), keyEquivalent: "")
            m.addItem(.separator())
            m.addItem(withTitle: "Hide Slop Field Guide", action: #selector(NSApplication.hide(_:)), keyEquivalent: "h")
            let others = m.addItem(withTitle: "Hide Others", action: #selector(NSApplication.hideOtherApplications(_:)), keyEquivalent: "h")
            others.keyEquivalentModifierMask = [.command, .option]
            m.addItem(.separator())
            m.addItem(withTitle: "Quit Slop Field Guide", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        }
        add("Edit") { m in
            m.addItem(withTitle: "Undo", action: Selector(("undo:")), keyEquivalent: "z")
            m.addItem(withTitle: "Redo", action: Selector(("redo:")), keyEquivalent: "Z")
            m.addItem(.separator())
            m.addItem(withTitle: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x")
            m.addItem(withTitle: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
            m.addItem(withTitle: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v")
            m.addItem(withTitle: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")
            m.addItem(.separator())
            m.addItem(withTitle: "Find Pattern…", action: #selector(focusSearch(_:)), keyEquivalent: "f")
        }
        add("View") { m in
            m.addItem(withTitle: "Show the Tell", action: #selector(toggleTell(_:)), keyEquivalent: "t")
            m.addItem(.separator())
            let appearance = NSMenuItem(title: "Appearance", action: nil, keyEquivalent: "")
            let sub = NSMenu(title: "Appearance")
            for (title, value) in [("Match System", "auto"), ("Light", "light"), ("Dark", "dark")] {
                let it = sub.addItem(withTitle: title, action: #selector(pickTheme(_:)), keyEquivalent: "")
                it.representedObject = value
                it.target = self
            }
            appearance.submenu = sub
            m.addItem(appearance)
            m.addItem(.separator())
            m.addItem(withTitle: "Open Lexicon (Markdown)", action: #selector(revealLexicon(_:)), keyEquivalent: "l")
            m.addItem(.separator())
            let fs = m.addItem(withTitle: "Enter Full Screen", action: #selector(NSWindow.toggleFullScreen(_:)), keyEquivalent: "f")
            fs.keyEquivalentModifierMask = [.command, .control]
        }
        add("Window") { m in
            m.addItem(withTitle: "Minimize", action: #selector(NSWindow.performMiniaturize(_:)), keyEquivalent: "m")
            m.addItem(withTitle: "Zoom", action: #selector(NSWindow.performZoom(_:)), keyEquivalent: "")
            m.addItem(withTitle: "Close", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")
            NSApp.windowsMenu = m
        }
        NSApp.mainMenu = main
    }
}

final class DragStrip: NSView {
    override func mouseDown(with event: NSEvent) {
        if event.clickCount == 2 { window?.performZoom(nil) } else { window?.performDrag(with: event) }
    }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.regular)
app.run()
