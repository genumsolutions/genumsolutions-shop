// =====================================================================
// Navigation param types for the GENUM Solutions SHOP app.
//
// Split from genumsolutions-app (2026-12-06). Whole-file split: this file is
// the shop app's copy of mobile/src/navigation/types.ts with the control-side
// routes (Tools / RemoteControl / DeviceSetup / DeviceConnection /
// UserPreferences / OpenTools) removed. Everything shop-side is unchanged, so
// both repos stay mergeable.
//
// The bottom bar is Home / Printing / Shop / Menu. Account and Cart are stack
// screens, exactly as in the original app.
// =====================================================================
import type { NavigatorScreenParams } from "@react-navigation/native";

export type MainTabParamList = {
  Home: undefined;
  Printing: undefined; // "3D Products" tab (bottom-nav label)
  Shop: undefined; // "Electronic Products" tab (bottom-nav label)
  Menu: undefined;
};

export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList> | undefined;
  Cart: undefined;
  ProductDetail: { productId: string };
  Checkout:
    | { provider?: "cod" | "esewa" | "khalti"; status?: string }
    | undefined;
  Services: undefined;
  Projects: undefined;
  Contact: undefined;
  About: undefined;
  Admin: undefined;
  AdminUserDetail: { userId: string };
  Journal: undefined;
  Printing: undefined;
  OpenTools: undefined;
  Legal: { doc: "privacy" | "terms" };
  OrderSuccess: { orderId?: string; provider?: string; paid?: boolean };
  Account: undefined;
  Update: undefined;
};
