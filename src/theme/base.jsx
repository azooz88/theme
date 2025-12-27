export const createBaseTokens = ({ direction }) => ({
    direction,

    fontFamily: direction === "rtl" ? "Cairo" : "Inter",

    /* ========== TYPOGRAPHY ========== */
    fontFamily: "Cairo",
    fontSize: 14,
    lineHeight: 1.5715,

    /* ========== LAYOUT ========== */
    borderRadius: 8,
    borderRadiusLG: 12,
    borderRadiusSM: 6,
    controlHeight: 40,
    controlHeightSM: 32,
    controlHeightLG: 48,

    /* ========== MOTION ========== */
    motionDurationFast: "0.1s",
    motionDurationMid: "0.2s",
    motionDurationSlow: "0.3s",

});
