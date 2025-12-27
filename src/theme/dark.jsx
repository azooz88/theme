import { theme } from "antd";
import { createBaseTokens } from "./base";

const { darkAlgorithm } = theme;

const darkTheme = ({ direction = "ltr", brand }) => ({
    algorithm: darkAlgorithm,

    token: {
        ...createBaseTokens({ direction }),

        /* ========== BRAND ========== */
        colorPrimary: brand.primary,
        colorPrimaryHover: brand.primaryHover,
        colorPrimaryActive: brand.primaryActive,
        colorPrimaryBorder: brand.primary,

        /* ========== STATUS COLORS ========== */
        colorSuccess: "#34d399",
        colorWarning: "#fbbf24",
        colorError: "#f87171",
        colorInfo: brand.primary,

        /* ========== BACKGROUNDS ========== */
        colorBgBase: "#020617",
        colorBgContainer: "#020617",
        colorBgLayout: "#020617",
        colorBgElevated: "#020617",
        colorBgSpotlight: "#020617",
        colorBgMask: "rgba(0,0,0,0.65)",

        /* ========== TEXT ========== */
        colorText: "#e5e7eb",
        colorTextSecondary: "#9ca3af",
        colorTextTertiary: "#6b7280",
        colorTextQuaternary: "#475569",
        colorTextDisabled: "#475569",

        /* ========== BORDERS ========== */
        colorBorder: "#1e293b",
        colorBorderSecondary: "#020617",

        /* ========== INTERACTION STATES ========== */
        colorBgTextHover: brand.textHoverBg,
        colorBgTextActive: brand.textActiveBg,
        colorBgTextSelected: brand.textActiveBg,

        controlItemBgHover: brand.textHoverBg,
        controlItemBgActive: brand.textActiveBg,

        /* ========== DISABLED ========== */
        colorBgContainerDisabled: "#020617",
        colorTextDisabled: "#475569",

        /* ========== SHADOWS ========== */
        boxShadow: "0 1px 2px rgba(0,0,0,0.6)",
        boxShadowSecondary: "0 4px 12px rgba(0,0,0,0.8)",
    },

    components: {
        Button: {
            borderRadius: 8,
        },

        Menu: {
            itemHoverBg: brand.menuHoverBg,
            itemSelectedBg: brand.menuSelectedBg,
            itemSelectedColor: brand.primary,
        },

        Select: {
            optionActiveBg: brand.menuHoverBg,
            optionSelectedBg: brand.menuSelectedBg,
            optionSelectedColor: brand.primary,
        },

        Dropdown: {
            colorBgElevated: "#020617",
        },

        List: {
            itemHoverBg: brand.tableRowHoverBg,
        },

        Input: {
            activeBorderColor: brand.primary,
            hoverBorderColor: brand.primaryHover,
        },

        Tabs: {
            itemActiveColor: brand.primary,
            itemHoverColor: brand.primaryHover,
            itemSelectedColor: brand.primary,
        },

        Table: {
            rowHoverBg: brand.tableRowHoverBg,
        },
    },
});

export default darkTheme;
