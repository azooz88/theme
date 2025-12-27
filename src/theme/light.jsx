import { theme } from "antd";
import { createBaseTokens } from "./base";



const { defaultAlgorithm } = theme;

const lightTheme = ({ direction = "ltr", brand }) => ({
    algorithm: defaultAlgorithm,
    token: {
        ...createBaseTokens({ direction }),


        /* ========== BRAND ========== */
        colorPrimary: brand.primary,
        colorPrimaryHover: brand.primaryHover,
        colorPrimaryActive: brand.primaryActive,
        colorPrimaryBorder: brand.primary,

        /* ========== STATUS COLORS ========== */
        colorSuccess: "#37a184",
        colorSuccessHover: "#2f8c71",
        colorWarning: "#df8600",
        colorWarningHover: "#c97700",
        colorError: "#dc143c",
        colorErrorHover: "#b11230",
        colorInfo: brand.primary,

        /* ========== BACKGROUNDS ========== */
        colorBgBase: "#ffffff",
        colorBgContainer: "#f8fafc",
        colorBgLayout: "#f1f5f9",
        colorBgElevated: "#ffffff",
        colorBgSpotlight: "rgba(0,0,0,0.85)",
        colorBgMask: "rgba(0,0,0,0.45)",

        /* ========== TEXT ========== */
        colorText: "#1f2937",
        colorTextSecondary: "#6b7280",
        colorTextTertiary: "#9ca3af",
        colorTextQuaternary: "#cbd5e1",
        colorTextDisabled: "#9ca3af",

        /* ========== BORDERS ========== */
        colorBorder: "#e5e7eb",
        colorBorderSecondary: "#f1f5f9",

        /* ========== INTERACTION STATES ========== */
        colorBgTextHover: brand.textHoverBg,
        colorBgTextActive: brand.textActiveBg,
        colorBgTextSelected: brand.textActiveBg,

        controlItemBgHover: brand.textHoverBg,
        controlItemBgActive: brand.textActiveBg,

        /* ========== DISABLED ========== */
        colorBgContainerDisabled: "#f1f5f9",
        colorTextDisabled: "#9ca3af",

        /* ========== SHADOWS ========== */
        boxShadow:
            "0 1px 2px rgba(0,0,0,0.04)",
        boxShadowSecondary:
            "0 4px 12px rgba(0,0,0,0.08)",

    },

    components: {
        Button: {
            borderRadius: 8,
            controlHeight: 40,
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
        Dropdown: {
            colorBgElevated: "#ffffff",
        },
        List: {
            itemHoverBg: "rgba(55,113,161,0.06)",
        },


    },
});

export default lightTheme;