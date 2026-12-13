// Renders the app icon (1024x1024 PNG): placeholder lines on a dark tile, one element circled in red.
// Usage: swift icon.swift out.png
import Cocoa

let S: CGFloat = 1024
let out = CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "icon.png"
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(S), pixelsHigh: Int(S), bitsPerSample: 8,
                           samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
                           bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
let ctx = NSGraphicsContext.current!.cgContext
// top-left origin
ctx.translateBy(x: 0, y: S); ctx.scaleBy(x: 1, y: -1)

func rgb(_ hex: Int, _ a: CGFloat = 1) -> CGColor {
    CGColor(srgbRed: CGFloat((hex >> 16) & 255) / 255, green: CGFloat((hex >> 8) & 255) / 255, blue: CGFloat(hex & 255) / 255, alpha: a)
}

// macOS icon tile: 824pt superellipse centered in 1024
let tile = CGMutablePath()
let inset: CGFloat = 100, size: CGFloat = 824, r = size / 2, n: CGFloat = 5
for i in 0...180 {
    let t = CGFloat(i) / 180 * .pi * 2
    let c = cos(t), s = sin(t)
    let x = inset + r + r * (c < 0 ? -1 : 1) * pow(abs(c), 2 / n)
    let y = inset + r + r * (s < 0 ? -1 : 1) * pow(abs(s), 2 / n)
    i == 0 ? tile.move(to: CGPoint(x: x, y: y)) : tile.addLine(to: CGPoint(x: x, y: y))
}
tile.closeSubpath()

// soft drop shadow
ctx.saveGState()
ctx.setShadow(offset: CGSize(width: 0, height: 14), blur: 28, color: rgb(0x000000, 0.35))
ctx.addPath(tile); ctx.setFillColor(rgb(0x141517)); ctx.fillPath()
ctx.restoreGState()

// tile gradient
ctx.saveGState()
ctx.addPath(tile); ctx.clip()
let grad = CGGradient(colorsSpace: CGColorSpace(name: CGColorSpace.sRGB), colors: [rgb(0x232427), rgb(0x0e0f11)] as CFArray, locations: [0, 1])!
ctx.drawLinearGradient(grad, start: CGPoint(x: 0, y: inset), end: CGPoint(x: 0, y: inset + size), options: [])
// faint top highlight
ctx.addPath(tile); ctx.setStrokeColor(rgb(0xffffff, 0.08)); ctx.setLineWidth(4); ctx.strokePath()
ctx.restoreGState()

func bar(_ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat, _ color: CGColor) {
    ctx.addPath(CGPath(roundedRect: CGRect(x: x, y: y, width: w, height: h), cornerWidth: h / 2, cornerHeight: h / 2, transform: nil))
    ctx.setFillColor(color); ctx.fillPath()
}
let ghost = rgb(0xffffff, 0.17)
bar(236, 300, 470, 40, ghost)
bar(236, 372, 380, 40, ghost)
bar(236, 482, 236, 76, rgb(0xf2f2f0))       // the element that's slop
bar(236, 632, 520, 40, ghost)
bar(236, 704, 330, 40, ghost)

// the tell: a red ring around it
ctx.saveGState()
ctx.translateBy(x: 354, y: 520)
ctx.rotate(by: -0.08)
ctx.addEllipse(in: CGRect(x: -178, y: -96, width: 356, height: 192))
ctx.setStrokeColor(rgb(0xf21c1c)); ctx.setLineWidth(26); ctx.strokePath()
ctx.restoreGState()

NSGraphicsContext.restoreGraphicsState()
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: out))
print("wrote \(out)")
