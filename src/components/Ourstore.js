// import { useNavigation } from "@react-navigation/native";
// import React from "react";
// import { useTranslation } from "react-i18next";
// import { ScrollView, StyleSheet, Text, View } from "react-native";
// import { COLORS } from "../../app/resources/colors";
// import { hp, wp } from "../../app/resources/dimensions"; // adjust path if needed
// import CommonHeader from "./CommonHeader";

// export default function OurStoreScreen() {
//     const navigation = useNavigation()
//     const { t } = useTranslation();
//     return (
//         <>
//             <CommonHeader
//                 title={t('Our Store')}
//                 showBackButton
//                 onBackPress={() => navigation.goBack()}
//             />
//             <ScrollView style={styles.container} contentContainerStyle={{ padding: wp(5) }}>
//                 <Text style={styles.header}>KAS Jewellery</Text>
//                 <Text style={styles.subHeader}>
//                     Explore our exclusive collections and offerings for our valued customers.
//                 </Text>

//                 {/* Collection Items */}
//                 <View style={styles.menuItem}>
//                     <Text style={styles.menuTitle}>Gold Jewelry</Text>
//                     <Text style={styles.menuDesc}>Elegant gold necklaces, bangles, and rings crafted to perfection.</Text>
//                 </View>

//                 <View style={styles.menuItem}>
//                     <Text style={styles.menuTitle}>Diamond Collection</Text>
//                     <Text style={styles.menuDesc}>Premium diamond rings, pendants, and earrings for special occasions.</Text>
//                 </View>

//                 <View style={styles.menuItem}>
//                     <Text style={styles.menuTitle}>Platinum & Silver</Text>
//                     <Text style={styles.menuDesc}>High-quality platinum and silver jewelry for everyday elegance.</Text>
//                 </View>

//                 <View style={styles.menuItem}>
//                     <Text style={styles.menuTitle}>Wedding & Engagement</Text>
//                     <Text style={styles.menuDesc}>Exclusive rings, sets, and bridal collections for weddings and engagements.</Text>
//                 </View>

//                 <View style={styles.menuItem}>
//                     <Text style={styles.menuTitle}>Custom Designs</Text>
//                     <Text style={styles.menuDesc}>Work with our expert designers to create personalized jewelry pieces.</Text>
//                 </View>

//                 <Text style={styles.footer}>
//                     Employees can view product details, track inventory, and assist customers effectively.
//                 </Text>
//             </ScrollView>
//         </>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: COLORS.background || "#f9f9f9",
//     },
//     header: {
//         fontSize: wp(6),
//         fontWeight: "700",
//         color: COLORS.primary || "#222",
//         marginBottom: hp(1),
//     },
//     subHeader: {
//         fontSize: wp(4),
//         fontWeight: "500",
//         color: "#555",
//         marginBottom: hp(3),
//     },
//     menuItem: {
//         backgroundColor: "#fff",
//         padding: wp(4),
//         borderRadius: wp(3),
//         marginBottom: hp(2),
//         shadowColor: "#000",
//         shadowOpacity: 0.05,
//         shadowRadius: 5,
//         elevation: 2,
//     },
//     menuTitle: {
//         fontSize: wp(4.5),
//         fontWeight: "600",
//         color: COLORS.primary || "#222",
//         marginBottom: hp(0.5),
//     },
//     menuDesc: {
//         fontSize: wp(3.5),
//         color: "#555",
//     },
//     footer: {
//         marginTop: hp(3),
//         fontSize: wp(3.8),
//         color: "#777",
//         textAlign: "center",
//     },
// });



import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../app/resources/colors";
import { hp, wp } from "../../app/resources/dimensions"; // adjust path if needed
import CommonHeader from "./CommonHeader";
import { fetchData } from "./api/Api";

const PRIMARY = COLORS.primary || "#1F3A5F";

const DEFAULT_CATEGORIES = [
    { key: "hr", icon: "account-group-outline", color: "#2563EB", title: "HR Management", desc: "Manage employees, departments, and leave activities." },
    { key: "attendance", icon: "calendar-check-outline", color: "#059669", title: "Attendance", desc: "Track employee attendance and working hours." },
    { key: "task", icon: "clipboard-check-outline", color: "#D97706", title: "Task Management", desc: "Assign tasks and monitor work progress." },
    { key: "project", icon: "briefcase-outline", color: "#7C3AED", title: "Project Management", desc: "Manage projects, resources, and project updates." },
    { key: "client", icon: "handshake-outline", color: "#0891B2", title: "Client Management", desc: "Organize client details and business relationships." },
    { key: "crm", icon: "chart-timeline-variant", color: "#DB2777", title: "CRM", desc: "Manage leads, follow-ups, and customer interactions." },
    { key: "inventory", icon: "warehouse", color: "#EA580C", title: "Inventory & Stock", desc: "Monitor materials, stock levels, and movements." },
    { key: "vendor", icon: "truck-delivery-outline", color: "#4F46E5", title: "Vendor Management", desc: "Manage vendor details and supplier coordination." },
    { key: "manufacturing", icon: "factory", color: "#475569", title: "Manufacturing", desc: "Track manufacturing activities and operations." },
    { key: "reports", icon: "chart-bar", color: "#16A34A", title: "Reports & Analytics", desc: "View business performance and operational reports." },
];

const DEFAULT_CONTENT = {
    title: "Our Store",
    subtitle: "Everything Your Business Needs, All in One Place.",
    description:
        "Explore Yuvaraj Connect, your complete business management platform for scaffolding manufacturing.",
};

// Set this when the backend API is ready. While it is empty, only the static content is shown.
const OUR_STORE_API_URL = "";

/*
 Expected API response (same fields as the static data):
 {
   "data": {
     "title": "Our Store",
     "subtitle": "Everything Your Business Needs, All in One Place.",
     "description": "Explore Yuvaraj Connect, ...",
     "categories": [
       {
         "title": "HR Management",
         "description": "Manage employees, departments, and leave activities.",
         "icon": "account-group-outline",   // optional, MaterialCommunityIcons name
         "color": "#2563EB"                 // optional, hex color
       }
     ]
   }
 }
*/

// Keeps only valid categories and fills in a default icon/color. Returns null if nothing usable.
const normalizeCategories = (raw) => {
    if (!Array.isArray(raw)) return null;
    const cleaned = raw
        .filter((c) => c && typeof c.title === "string" && c.title.trim() !== "")
        .map((c, i) => ({
            key: c.key || String(i),
            title: c.title,
            desc: typeof c.description === "string" ? c.description : c.desc || "",
            icon: c.icon || "view-grid-outline",
            color: /^#([0-9a-fA-F]{6})$/.test(c.color || "") ? c.color : PRIMARY,
        }));
    return cleaned.length > 0 ? cleaned : null;
};

// Returns { content, categories } or null when the API has no usable data.
// const fetchOurStore = async (signal) => {
//     if (!OUR_STORE_API_URL) return null;

//     const res = await fetch(OUR_STORE_API_URL, {
//         method: "GET",
//         headers: { Accept: "application/json" },
//         signal,
//     });
//     if (!res.ok) throw new Error(`Our Store API failed: ${res.status}`);

//     const json = await res.json();
//     const data = json?.data ?? json;
//     const categories = normalizeCategories(data?.categories);
//     if (!categories) return null;

//     return {
//         categories,
//         content: {
//             title: data.title || DEFAULT_CONTENT.title,
//             subtitle: data.subtitle || DEFAULT_CONTENT.subtitle,
//             description: data.description || DEFAULT_CONTENT.description,
//         },
//     };
// };
// Returns { content, categories } or null when the API has no usable data.
const fetchOurStore = async () => {
    const json = await fetchData("get-our-store", "POST", {});
    console.log("Our Store API:", json);   // temporary, to check the response

    const data = json?.data;
    if (!json?.success || !data) return null;

    const categories = normalizeCategories(data.categories);
    if (!categories) return null;   // no categories saved yet -> keep static content

    return {
        categories,
        content: {
            title: data.title || DEFAULT_CONTENT.title,
            subtitle: data.subtitle || DEFAULT_CONTENT.subtitle,
            description: data.description || DEFAULT_CONTENT.description,
        },
    };
};
export default function OurStoreScreen() {
    const navigation = useNavigation();
    const { t } = useTranslation();

    // Static content shows immediately; it is replaced only if the API returns valid data.
    const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
    const [content, setContent] = useState(DEFAULT_CONTENT);

    // useEffect(() => {
    //     const controller = new AbortController();
    //     const timeout = setTimeout(() => controller.abort(), 10000);

    //     (async () => {
    //         try {
    //             const result = await fetchOurStore(controller.signal);
    //             if (result) {
    //                 setCategories(result.categories);
    //                 setContent(result.content);
    //             }
    //         } catch (e) {
    //             // Network error, timeout or bad response: keep the static content.
    //         } finally {
    //             clearTimeout(timeout);
    //         }
    //     })();

    //     return () => {
    //         clearTimeout(timeout);
    //         controller.abort();
    //     };
    // }, []);
useEffect(() => {
    let cancelled = false;

    (async () => {
        try {
            const result = await fetchOurStore();
            if (result && !cancelled) {
                setCategories(result.categories);
                setContent(result.content);
            }
        } catch (e) {
            // Network error or bad response: keep the static content.
            console.log("Our Store API error:", e?.message);
        }
    })();

    return () => {
        cancelled = true;
    };
}, []);
    return (
        <>
            <CommonHeader
                title={t("Our Store")}
                showBackButton
                onBackPress={() => navigation.goBack()}
            />
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero */}
                <View style={styles.hero}>
                    <View style={styles.heroCircleLarge} />
                    <View style={styles.heroCircleSmall} />
                    <Text style={styles.heroTitle}>{t(content.title)}</Text>
                    <Text style={styles.heroSubtitle}>
                        {t(content.subtitle)}
                    </Text>
                    <Text style={styles.heroDesc}>
                        {t(
                            content.description
                        )}
                    </Text>
                </View>

                {/* Categories */}
                <Text style={styles.sectionTitle}>{t("Store Categories")}</Text>
                <View style={styles.grid}>
                    {categories.map((item, index) => (
                        <View key={`${index}-${item.title}`} style={styles.card}>
                            <View style={[styles.iconWrap, { backgroundColor: item.color + "1A" }]}>
                                <MaterialCommunityIcons name={item.icon} size={wp(6.5)} color={item.color} />
                            </View>
                            <Text style={styles.cardTitle}>{t(item.title)}</Text>
                            <Text style={styles.cardDesc}>{t(item.desc)}</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background || "#F4F6FA",
    },
    content: {
        padding: wp(4),
        paddingBottom: hp(5),
    },

    // Hero
    hero: {
        backgroundColor: PRIMARY,
        borderRadius: wp(5),
        padding: wp(5),
        marginBottom: hp(3),
        overflow: "hidden",
    },
    heroCircleLarge: {
        position: "absolute",
        right: -wp(12),
        top: -wp(12),
        width: wp(40),
        height: wp(40),
        borderRadius: wp(20),
        backgroundColor: "rgba(255,255,255,0.08)",
    },
    heroCircleSmall: {
        position: "absolute",
        right: wp(14),
        bottom: -wp(10),
        width: wp(22),
        height: wp(22),
        borderRadius: wp(11),
        backgroundColor: "rgba(255,255,255,0.06)",
    },
    heroTitle: {
        fontSize: wp(6.5),
        fontWeight: "700",
        color: "#FFFFFF",
        marginBottom: hp(0.8),
    },
    heroSubtitle: {
        fontSize: wp(4),
        fontWeight: "600",
        color: "#FFFFFF",
        marginBottom: hp(1),
    },
    heroDesc: {
        fontSize: wp(3.5),
        lineHeight: wp(5.2),
        color: "rgba(255,255,255,0.85)",
    },

    // Section
    sectionTitle: {
        fontSize: wp(4.5),
        fontWeight: "700",
        color: "#1E293B",
        marginBottom: hp(1.5),
    },
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
    card: {
        width: "48.5%",
        backgroundColor: "#FFFFFF",
        borderRadius: wp(4),
        padding: wp(3.5),
        marginBottom: wp(3),
        shadowColor: "#0F172A",
        shadowOpacity: 0.06,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    iconWrap: {
        width: wp(12),
        height: wp(12),
        borderRadius: wp(3.5),
        alignItems: "center",
        justifyContent: "center",
        marginBottom: hp(1.2),
    },
    cardTitle: {
        fontSize: wp(3.8),
        fontWeight: "700",
        color: "#1E293B",
        marginBottom: hp(0.5),
    },
    cardDesc: {
        fontSize: wp(3.2),
        lineHeight: wp(4.6),
        color: "#64748B",
    },
});