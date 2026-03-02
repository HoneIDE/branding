import SwiftUI

/// Hone Brand Colors
/// https://github.com/nicehone/brand
public enum HoneColors {

    // MARK: - Primary Brand

    public static let teal = Color(hex: 0x00D4AA)
    public static let cyan = Color(hex: 0x00B4D8)
    public static let blue = Color(hex: 0x0077B6)
    public static let mint = Color(hex: 0x00FFD0)

    // MARK: - Dark Theme

    public enum Dark {
        public static let bg = Color(hex: 0x0D1117)
        public static let surface = Color(hex: 0x161B22)
        public static let elevated = Color(hex: 0x1C2128)
        public static let border = Color(hex: 0x30363D)
        public static let borderMuted = Color(hex: 0x21262D)
        public static let text = Color(hex: 0xE6EDF3)
        public static let textSecondary = Color(hex: 0x8B949E)
        public static let textTertiary = Color(hex: 0x484F58)
    }

    // MARK: - Light Theme

    public enum Light {
        public static let bg = Color.white
        public static let surface = Color(hex: 0xF6F8FA)
        public static let elevated = Color(hex: 0xEAEEF2)
        public static let border = Color(hex: 0xD0D7DE)
        public static let borderMuted = Color(hex: 0xD8DEE4)
        public static let text = Color(hex: 0x1F2328)
        public static let textSecondary = Color(hex: 0x656D76)
        public static let textTertiary = Color(hex: 0x8B949E)
    }

    // MARK: - Semantic

    public static let success = Color(hex: 0x3FB950)
    public static let warning = Color(hex: 0xD29922)
    public static let error = Color(hex: 0xF85149)
    public static let info = Color(hex: 0x58A6FF)

    // MARK: - Gradient

    public static let brandGradient = LinearGradient(
        colors: [teal, cyan, blue],
        startPoint: .topLeading,
        endPoint: .bottomTrailing
    )
}

// MARK: - Color Extension

extension Color {
    init(hex: UInt, alpha: Double = 1.0) {
        self.init(
            .sRGB,
            red: Double((hex >> 16) & 0xFF) / 255.0,
            green: Double((hex >> 8) & 0xFF) / 255.0,
            blue: Double(hex & 0xFF) / 255.0,
            opacity: alpha
        )
    }
}
