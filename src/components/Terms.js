// import { useNavigation } from "@react-navigation/native";
// import React from "react";
// import { useTranslation } from "react-i18next";
// import { ScrollView, StyleSheet, Text, View } from "react-native";
// import { COLORS } from "../../app/resources/colors";
// import { hp, wp } from "../../app/resources/dimensions"; // adjust path if needed
// import CommonHeader from "./CommonHeader";

// export default function TermsScreen() {
//     const navigation = useNavigation();
//     const { t } = useTranslation();

//     return (
//         <>
//             <CommonHeader
//                 title={t('Terms & Conditions')}
//                 showBackButton
//                 onBackPress={() => navigation.goBack()}
//             />
//             <ScrollView style={styles.container} contentContainerStyle={{ padding: wp(5) }}>
//                 <Text style={styles.header}>KAS Jewellery - Terms & Conditions</Text>
//                 <Text style={styles.subHeader}>
//                     Please read these terms and conditions carefully before using the KAS Jewellery Employee App.
//                 </Text>

//                 <View style={styles.section}>
//                     <Text style={styles.sectionTitle}>1. Use of App</Text>
//                     <Text style={styles.sectionText}>
//                         Employees are granted access to the app solely for internal purposes. Misuse or unauthorized access is prohibited.
//                     </Text>
//                 </View>

//                 <View style={styles.section}>
//                     <Text style={styles.sectionTitle}>2. Data Privacy</Text>
//                     <Text style={styles.sectionText}>
//                         All customer and product data accessed through this app must be handled confidentially and in compliance with company policies.
//                     </Text>
//                 </View>

//                 <View style={styles.section}>
//                     <Text style={styles.sectionTitle}>3. Intellectual Property</Text>
//                     <Text style={styles.sectionText}>
//                         All content, images, and information provided in the app are the property of KAS Jewellery and may not be reproduced without permission.
//                     </Text>
//                 </View>

//                 <View style={styles.section}>
//                     <Text style={styles.sectionTitle}>4. Liability</Text>
//                     <Text style={styles.sectionText}>
//                         KAS Jewellery is not responsible for any personal devices or data misuse outside the app’s intended use.
//                     </Text>
//                 </View>

//                 <View style={styles.section}>
//                     <Text style={styles.sectionTitle}>5. Updates</Text>
//                     <Text style={styles.sectionText}>
//                         Terms may be updated periodically. Employees are responsible for reviewing the latest version.
//                     </Text>
//                 </View>

//                 <Text style={styles.footer}>
//                     By using the KAS Jewellery Employee App, you agree to these Terms & Conditions.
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
//     section: {
//         backgroundColor: "#fff",
//         padding: wp(4),
//         borderRadius: wp(3),
//         marginBottom: hp(2),
//         shadowColor: "#000",
//         shadowOpacity: 0.05,
//         shadowRadius: 5,
//         elevation: 2,
//     },
//     sectionTitle: {
//         fontSize: wp(4.5),
//         fontWeight: "600",
//         color: COLORS.primary || "#222",
//         marginBottom: hp(0.5),
//     },
//     sectionText: {
//         fontSize: wp(3.5),
//         color: "#555",
//         lineHeight: hp(2.2),
//     },
//     footer: {
//         marginTop: hp(3),
//         fontSize: wp(3.8),
//         color: "#777",
//         textAlign: "center",
//     },
// });




import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../../app/resources/colors";
import { hp, wp } from "../../app/resources/dimensions"; // adjust path if needed
import CommonHeader from "./CommonHeader";

const PRIMARY = COLORS.primary || "#1F3A5F";

// block types: { text } | { heading, bullets } | { bullets } | { contact: [[label, value], ...] }
const DEFAULT_SECTIONS = [
    {
        title: "Introduction",
        blocks: [
            { text: 'Welcome to Yuvaraj Connect, a business management application operated by Yuvaraj Scaffolding Private Limited ("Company", "we", "our", or "us").' },
            { text: "Yuvaraj Connect provides an integrated platform for managing employees, HR activities, attendance, tasks, projects, clients, CRM, vendors, inventory, and manufacturing operations." },
            { text: "By accessing or using this application, you agree to comply with these Terms & Conditions. If you do not agree with these terms, please discontinue using the application." },
        ],
    },
    {
        title: "Eligibility & User Accounts",
        blocks: [
            { text: "The application is intended for authorized employees, business owners, administrators, clients, vendors, and other approved users." },
            {
                bullets: [
                    "Users must provide accurate and up-to-date information during registration.",
                    "Login credentials must be kept confidential.",
                    "Users are responsible for activities performed through their accounts.",
                    "Unauthorized account access or sharing of login credentials is prohibited.",
                ],
            },
        ],
    },
    {
        title: "Application Usage",
        blocks: [
            { text: "Yuvaraj Connect may provide the following features:" },
            {
                bullets: [
                    "HR and employee management.",
                    "Attendance and leave management.",
                    "Task assignment and tracking.",
                    "Project management and monitoring.",
                    "Client and CRM management.",
                    "Vendor management.",
                    "Inventory and stock management.",
                    "Manufacturing and operational tracking.",
                    "Reports and business analytics.",
                ],
            },
            { text: "Available features may vary depending on the user's assigned role and access permissions." },
        ],
    },
    {
        title: "Employee Responsibilities",
        blocks: [
            { text: "Employees using the application agree to:" },
            {
                bullets: [
                    "Record attendance accurately.",
                    "Submit genuine leave and permission requests.",
                    "Complete assigned tasks within the specified timelines.",
                    "Provide accurate work updates.",
                    "Use the application for authorized business purposes.",
                    "Protect confidential company and customer information.",
                    "Follow company policies and management instructions.",
                ],
            },
            { text: "Any misuse, false reporting, or unauthorized modification of records may be subject to company action under applicable policies." },
        ],
    },
    {
        title: "Attendance & Location Services",
        blocks: [
            { text: "The application may use device location services to support attendance verification." },
            {
                bullets: [
                    "Users must enable the required permissions for location-based attendance features.",
                    "Attendance records should reflect actual working activities.",
                    "Users must not manipulate, falsify, or misuse attendance records.",
                    "Location access may be required while using certain attendance features, including approved background location functionality where enabled.",
                    "Attendance corrections are subject to authorized management approval.",
                ],
            },
        ],
    },
    {
        title: "Task & Project Management",
        blocks: [
            {
                bullets: [
                    "Tasks and projects may be assigned by authorized managers or administrators.",
                    "Users are responsible for reviewing their assignments and providing accurate progress updates.",
                    "Project information must not be modified or shared without proper authorization.",
                    "Project timelines, responsibilities, and updates may be monitored by authorized management personnel.",
                ],
            },
        ],
    },
    {
        title: "Client & Vendor Responsibilities",
        blocks: [
            {
                bullets: [
                    "Users must provide accurate client and vendor information.",
                    "Business communications and transaction details must be genuine.",
                    "Confidential client, vendor, and commercial information must be protected.",
                    "Unauthorized use or disclosure of business information is prohibited.",
                ],
            },
        ],
    },
    {
        title: "Inventory & Manufacturing Management",
        blocks: [
            {
                bullets: [
                    "Stock and inventory records must be updated accurately.",
                    "Material movements and manufacturing activities must be recorded as required.",
                    "Unauthorized stock adjustments or data modifications are prohibited.",
                    "Users are responsible for activities performed under their assigned permissions.",
                ],
            },
        ],
    },
    {
        title: "Data Privacy & Security",
        blocks: [
            { text: "Your use of Yuvaraj Connect is also governed by our Privacy Policy." },
            { text: "We take reasonable measures to protect user and business information. However, users must maintain account security and avoid sharing confidential information with unauthorized persons." },
        ],
    },
    {
        title: "Prohibited Activities",
        blocks: [
            { text: "Users must not:" },
            {
                bullets: [
                    "Access another user's account without authorization.",
                    "Share confidential company information without permission.",
                    "Manipulate attendance, project, task, or inventory records.",
                    "Upload misleading, unlawful, or unauthorized content.",
                    "Attempt to disrupt application functionality or security.",
                    "Reverse engineer, copy, or misuse application features.",
                    "Use the application for fraudulent or unauthorized activities.",
                ],
            },
        ],
    },
    {
        title: "Application Availability",
        blocks: [
            { text: "We aim to provide reliable and uninterrupted application services. However, temporary interruptions may occur due to maintenance, technical issues, network failures, updates, or circumstances beyond our control." },
            { text: "The Company reserves the right to modify, update, suspend, or discontinue application features when necessary." },
        ],
    },
    {
        title: "Account Suspension & Termination",
        blocks: [
            { text: "The Company reserves the right to restrict, suspend, or terminate user access in cases involving:" },
            {
                bullets: [
                    "Violation of these Terms & Conditions.",
                    "Unauthorized access or misuse.",
                    "Fraudulent activities or inaccurate records.",
                    "Employment termination or removal of user authorization.",
                    "Security risks or other legitimate business requirements.",
                ],
            },
            { text: "Access may be restored at the Company's discretion where appropriate." },
        ],
    },
    {
        title: "Intellectual Property",
        blocks: [
            { text: "All application content, software, design, logos, trademarks, features, and related materials are owned by or licensed to the Company." },
            { text: "Users may not copy, distribute, reproduce, modify, or commercially exploit any application content without prior written authorization." },
        ],
    },
    {
        title: "Limitation of Liability",
        blocks: [
            { text: "Yuvaraj Scaffolding Private Limited shall not be responsible for losses arising from unauthorized account access caused by user negligence, inaccurate information submitted by users, network interruptions, third-party service failures, or circumstances beyond the Company's reasonable control, to the extent permitted by applicable law." },
            { text: "Nothing in these terms excludes liability that cannot legally be excluded." },
        ],
    },
    {
        title: "Changes to Terms & Conditions",
        blocks: [
            { text: "The Company may revise these Terms & Conditions from time to time to reflect changes in application features, business operations, or legal requirements." },
            { text: "Updated terms will be published through the application or other official communication channels. Continued use of the application after updated terms take effect constitutes acceptance, where permitted by applicable law." },
        ],
    },
    {
        title: "Governing Law & Jurisdiction",
        blocks: [
            { text: "These Terms & Conditions shall be governed by the laws of India. Subject to applicable law, courts having jurisdiction in Madurai, Tamil Nadu, shall have jurisdiction over disputes arising from the use of this application." },
        ],
    },
    {
        title: "Contact Us",
        blocks: [
            { text: "For questions, support, or clarification regarding these Terms & Conditions, please contact us:" },
            {
                contact: [
                    ["Company", "Yuvaraj Scaffolding Private Limited"],
                    ["Application", "Yuvaraj Connect"],
                    ["Phone", "99653 94077"],
                    ["Address", "Survey No. 213/18, Meenakshi Nagar, Mullai Nagar South, Thanakankulam, Madurai – 625006, Tamil Nadu, India."],
                ],
            },
        ],
    },
];

const DEFAULT_META = {
    effectiveDate: "18 December 2026",
    lastUpdated: "18 December 2026",
    footer: "© 2026 Yuvaraj Scaffolding Private Limited. All Rights Reserved.",
};

// Set this when the backend API is ready. While it is empty, only the static content is shown.
const TERMS_API_URL = "";

/*
 Expected API response (same shape as DEFAULT_SECTIONS):
 {
   "data": {
     "effective_date": "18 December 2026",
     "last_updated": "18 December 2026",
     "footer": "© 2026 Yuvaraj Scaffolding Private Limited. All Rights Reserved.",   // optional
     "sections": [
       { "title": "Introduction", "blocks": [ { "text": "..." } ] },
       { "title": "Eligibility & User Accounts", "blocks": [ { "text": "..." }, { "bullets": ["..."] } ] },
       { "title": "Contact Us", "blocks": [ { "contact": [["Phone", "99653 94077"]] } ] }
     ]
   }
 }
*/

// Keeps only valid sections/blocks. Returns null if nothing usable came back.
const normalizeSections = (raw) => {
    if (!Array.isArray(raw)) return null;
    const cleaned = raw
        .filter((s) => s && typeof s.title === "string" && Array.isArray(s.blocks))
        .map((s) => ({
            title: s.title,
            blocks: s.blocks.filter(
                (b) =>
                    b &&
                    (typeof b.text === "string" ||
                        Array.isArray(b.bullets) ||
                        Array.isArray(b.contact))
            ),
        }))
        .filter((s) => s.blocks.length > 0);
    return cleaned.length > 0 ? cleaned : null;
};

// Returns { sections, effectiveDate, lastUpdated, footer } or null when the API has no usable data.
const fetchTerms = async (signal) => {
    if (!TERMS_API_URL) return null;

    const res = await fetch(TERMS_API_URL, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal,
    });
    if (!res.ok) throw new Error(`Terms API failed: ${res.status}`);

    const json = await res.json();
    const data = json?.data ?? json;
    const sections = normalizeSections(data?.sections);
    if (!sections) return null;

    return {
        sections,
        effectiveDate: data.effective_date,
        lastUpdated: data.last_updated,
        footer: data.footer,
    };
};

export default function TermsScreen() {
    const navigation = useNavigation();
    const { t } = useTranslation();

    // Static content shows immediately; it is replaced only if the API returns valid data.
    const [sections, setSections] = useState(DEFAULT_SECTIONS);
    const [meta, setMeta] = useState(DEFAULT_META);

    useEffect(() => {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10000);

        (async () => {
            try {
                const result = await fetchTerms(controller.signal);
                if (result) {
                    setSections(result.sections);
                    setMeta({
                        effectiveDate: result.effectiveDate || DEFAULT_META.effectiveDate,
                        lastUpdated: result.lastUpdated || DEFAULT_META.lastUpdated,
                        footer: result.footer || DEFAULT_META.footer,
                    });
                }
            } catch (e) {
                // Network error, timeout or bad response: keep the static content.
            } finally {
                clearTimeout(timeout);
            }
        })();

        return () => {
            clearTimeout(timeout);
            controller.abort();
        };
    }, []);

    const renderBlock = (block, index) => {
        if (block.contact) {
            return (
                <View key={index} style={styles.contactBox}>
                    {block.contact.map(([label, value], ci) => (
                        <View key={ci} style={styles.contactRow}>
                            <Text style={styles.contactLabel}>{t(label)}</Text>
                            <Text style={styles.contactValue}>{value}</Text>
                        </View>
                    ))}
                </View>
            );
        }

        if (block.bullets) {
            return (
                <View key={index} style={styles.bulletGroup}>
                    {block.heading ? <Text style={styles.groupHeading}>{t(block.heading)}</Text> : null}
                    {block.bullets.map((item, bi) => (
                        <View key={bi} style={styles.bulletRow}>
                            <View style={styles.bulletDot} />
                            <Text style={styles.bulletText}>{t(item)}</Text>
                        </View>
                    ))}
                </View>
            );
        }

        return (
            <Text key={index} style={styles.paragraph}>
                {t(block.text)}
            </Text>
        );
    };

    return (
        <>
            <CommonHeader
                title={t("Terms & Conditions")}
                showBackButton
                onBackPress={() => navigation.goBack()}
            />
            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Header card */}
                <View style={styles.hero}>
                    <View style={styles.heroCircle} />
                    <Text style={styles.heroTitle}>{t("Yuvaraj Connect App")}</Text>
                    <Text style={styles.heroSubtitle}>{t("Terms & Conditions")}</Text>
                    <View style={styles.heroMeta}>
                        <Text style={styles.heroMetaText}>
                            {t("Operated by")}: Yuvaraj Scaffolding Private Limited
                        </Text>
                        <Text style={styles.heroMetaText}>
                            {t("Effective Date")}: {meta.effectiveDate}
                        </Text>
                        <Text style={styles.heroMetaText}>
                            {t("Last Updated")}: {meta.lastUpdated}
                        </Text>
                    </View>
                </View>

                {/* Sections */}
                {sections.map((section, i) => (
                    <View key={`${i}-${section.title}`} style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <View style={styles.numberBadge}>
                                <Text style={styles.numberText}>{i + 1}</Text>
                            </View>
                            <Text style={styles.sectionTitle}>{t(section.title)}</Text>
                        </View>
                        {section.blocks.map(renderBlock)}
                    </View>
                ))}

                <Text style={styles.footer}>{meta.footer}</Text>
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

    // Header card
    hero: {
        backgroundColor: PRIMARY,
        borderRadius: wp(5),
        padding: wp(5),
        marginBottom: hp(2.5),
        overflow: "hidden",
    },
    heroCircle: {
        position: "absolute",
        right: -wp(12),
        top: -wp(12),
        width: wp(40),
        height: wp(40),
        borderRadius: wp(20),
        backgroundColor: "rgba(255,255,255,0.08)",
    },
    heroTitle: {
        fontSize: wp(6),
        fontWeight: "700",
        color: "#FFFFFF",
    },
    heroSubtitle: {
        fontSize: wp(4),
        fontWeight: "600",
        color: "rgba(255,255,255,0.9)",
        marginTop: hp(0.4),
        marginBottom: hp(1.5),
    },
    heroMeta: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: "rgba(255,255,255,0.3)",
        paddingTop: hp(1.2),
    },
    heroMetaText: {
        fontSize: wp(3.3),
        color: "rgba(255,255,255,0.85)",
        marginBottom: hp(0.3),
    },

    // Section card
    section: {
        backgroundColor: "#FFFFFF",
        borderRadius: wp(4),
        padding: wp(4),
        marginBottom: hp(2),
        shadowColor: "#0F172A",
        shadowOpacity: 0.06,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: hp(1.2),
    },
    numberBadge: {
        width: wp(7),
        height: wp(7),
        borderRadius: wp(3.5),
        backgroundColor: PRIMARY + "1A",
        alignItems: "center",
        justifyContent: "center",
        marginRight: wp(2.5),
    },
    numberText: {
        fontSize: wp(3.4),
        fontWeight: "700",
        color: PRIMARY,
    },
    sectionTitle: {
        flex: 1,
        fontSize: wp(4.3),
        fontWeight: "700",
        color: "#1E293B",
    },

    // Content
    paragraph: {
        fontSize: wp(3.5),
        lineHeight: wp(5.4),
        color: "#475569",
        marginBottom: hp(1),
    },
    groupHeading: {
        fontSize: wp(3.7),
        fontWeight: "600",
        color: PRIMARY,
        marginBottom: hp(0.6),
    },
    bulletGroup: {
        marginBottom: hp(1.2),
    },
    bulletRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: hp(0.6),
    },
    bulletDot: {
        width: wp(1.6),
        height: wp(1.6),
        borderRadius: wp(0.8),
        backgroundColor: PRIMARY,
        marginTop: wp(2.1),
        marginRight: wp(2.5),
    },
    bulletText: {
        flex: 1,
        fontSize: wp(3.5),
        lineHeight: wp(5.4),
        color: "#475569",
    },

    // Contact
    contactBox: {
        backgroundColor: "#F4F6FA",
        borderRadius: wp(3),
        padding: wp(3.5),
        marginBottom: hp(1.2),
    },
    contactRow: {
        marginBottom: hp(1),
    },
    contactLabel: {
        fontSize: wp(3.2),
        fontWeight: "600",
        color: "#64748B",
        marginBottom: hp(0.2),
    },
    contactValue: {
        fontSize: wp(3.6),
        lineHeight: wp(5.4),
        color: "#1E293B",
    },

    footer: {
        marginTop: hp(1),
        fontSize: wp(3.3),
        color: "#64748B",
        textAlign: "center",
    },
});