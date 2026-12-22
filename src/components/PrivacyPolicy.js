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
            { text: 'Yuvaraj Scaffolding Private Limited ("Company", "we", "our", or "us") operates the Yuvaraj Connect mobile application.' },
            { text: "Yuvaraj Connect is an integrated business management platform designed for scaffolding manufacturing operations, employees, business owners, vendors, clients, and management teams." },
            { text: "We respect your privacy and are committed to protecting the personal and business information collected through our application." },
            { text: "This Privacy Policy explains how we collect, use, store, and protect your information when you use Yuvaraj Connect." },
        ],
    },
    {
        title: "Information We Collect",
        blocks: [
            { text: "Depending on your role and app usage, we may collect the following information:" },
            {
                heading: "Personal Information",
                bullets: [
                    "Name and contact details",
                    "Mobile number and email address",
                    "Employee ID and designation",
                    "Department and profile information",
                    "Login credentials",
                ],
            },
            {
                heading: "Attendance & Location Information",
                bullets: [
                    "Check-in and check-out records",
                    "Attendance and working hours",
                    "Location information, where enabled and permitted",
                    "Attendance-related activity records",
                ],
            },
            {
                heading: "Business Information",
                bullets: [
                    "Client and vendor details",
                    "Project information",
                    "Task assignments and updates",
                    "Inventory and stock records",
                    "Manufacturing and operational information",
                    "CRM and business communication records",
                ],
            },
            {
                heading: "Device Information",
                bullets: [
                    "Device type and operating system",
                    "App version and technical information",
                    "Login activity and diagnostic data",
                    "Notification preferences",
                ],
            },
        ],
    },
    {
        title: "How We Use Your Information",
        blocks: [
            { text: "We use collected information to:" },
            {
                bullets: [
                    "Manage employee profiles and HR activities.",
                    "Record and monitor employee attendance.",
                    "Manage leave requests and permissions.",
                    "Assign and track employee tasks.",
                    "Monitor project activities and progress.",
                    "Maintain client and vendor information.",
                    "Manage inventory, stock, and manufacturing operations.",
                    "Generate business reports and analytics.",
                    "Send important notifications and updates.",
                    "Maintain application security and prevent unauthorized access.",
                    "Improve application performance and user experience.",
                ],
            },
        ],
    },
    {
        title: "Location Permission",
        blocks: [
            { text: "Yuvaraj Connect may request location permission for attendance and authorized business activities." },
            { text: "Location information may be used to:" },
            {
                bullets: [
                    "Support location-based attendance.",
                    "Verify authorized check-in and check-out activities.",
                    "Maintain attendance records.",
                    "Support approved operational workflows.",
                ],
            },
            { text: "Location information is accessed only for disclosed and authorized purposes, according to the permissions granted and the application's functionality." },
            { text: "If background location access is enabled for an approved attendance feature, location information may be collected while the app is running in the background, subject to device permissions and applicable requirements." },
            { text: "Users can manage location permissions through their device settings. Disabling location access may affect location-dependent features." },
        ],
    },
    {
        title: "Data Sharing",
        blocks: [
            { text: "We do not sell or rent users' personal information." },
            { text: "Information may be shared with:" },
            {
                bullets: [
                    "Authorized company administrators and management.",
                    "Relevant HR and department personnel.",
                    "Authorized project managers and business users.",
                    "Service providers supporting hosting, notifications, and application operations.",
                    "Government authorities when legally required.",
                ],
            },
            { text: "Access to information is controlled according to user roles and authorized business responsibilities." },
        ],
    },
    {
        title: "Data Security",
        blocks: [
            { text: "We implement appropriate technical and organizational security measures to protect information against unauthorized access, misuse, alteration, disclosure, or loss." },
            { text: "Access to business and personal information is restricted to authorized users based on their assigned permissions." },
            { text: "However, no electronic storage or transmission method can guarantee absolute security." },
        ],
    },
    {
        title: "Data Retention",
        blocks: [
            { text: "We retain personal and business information only for as long as necessary to provide application services, fulfil business requirements, maintain operational records, and comply with applicable legal obligations." },
            { text: "When information is no longer required, it may be securely deleted or anonymized, subject to applicable retention requirements." },
        ],
    },
    {
        title: "User Rights",
        blocks: [
            { text: "Subject to applicable laws, users may:" },
            {
                bullets: [
                    "Request access to their personal information.",
                    "Request correction of inaccurate information.",
                    "Request deletion of personal information where applicable.",
                    "Withdraw consent where processing is based on consent.",
                    "Raise privacy-related concerns or complaints.",
                ],
            },
            { text: "Certain business records may need to be retained to meet legal, contractual, or legitimate operational requirements." },
        ],
    },
    {
        title: "Third-Party Services",
        blocks: [
            { text: "Yuvaraj Connect may use third-party services for application hosting, analytics, notifications, security, and technical support." },
            { text: "Such services may process relevant information according to their respective privacy policies and contractual obligations." },
            { text: "We encourage users to review the privacy policies of applicable third-party service providers." },
        ],
    },
    {
        title: "Children's Privacy",
        blocks: [
            { text: "Yuvaraj Connect is designed for authorized business users, employees, vendors, clients, and management personnel. It is not intended to be used as a service for children." },
        ],
    },
    {
        title: "Changes to This Privacy Policy",
        blocks: [
            { text: "Yuvaraj Scaffolding Private Limited may update this Privacy Policy from time to time to reflect changes in application features, business operations, or applicable legal requirements." },
            { text: "Updated versions will be published within the application or through our official communication channels." },
        ],
    },
    {
        title: "Contact Us",
        blocks: [
            { text: "For questions, concerns, or requests regarding this Privacy Policy or your personal information, please contact us:" },
            {
                contact: [
                    ["Company", "Yuvaraj Scaffolding Private Limited"],
                    ["Application", "Yuvaraj Connect"],
                    ["Phone", "99653 94077"],
                    ["Address", "Survey no: 213/18, Meenakshi Nagar, Mullai Nagar south, Thanakankulam, Madurai-625006."],
                ],
            },
            { text: "We are committed to addressing privacy-related requests and concerns in accordance with applicable laws." },
        ],
    },
];

const DEFAULT_META = {
    effectiveDate: "18 December 2026",
    lastUpdated: "18 December 2026",
};

// Set this when the backend API is ready. While it is empty, only the static content is shown.
const PRIVACY_POLICY_API_URL = "";

/*
 Expected API response (same shape as DEFAULT_SECTIONS):
 {
   "data": {
     "effective_date": "18 December 2026",
     "last_updated": "18 December 2026",
     "sections": [
       { "title": "Introduction", "blocks": [ { "text": "..." } ] },
       { "title": "Information We Collect", "blocks": [ { "heading": "Personal Information", "bullets": ["..."] } ] },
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

// Returns { sections, effectiveDate, lastUpdated } or null when the API has no usable data.
const fetchPrivacyPolicy = async (signal) => {
    if (!PRIVACY_POLICY_API_URL) return null;

    const res = await fetch(PRIVACY_POLICY_API_URL, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal,
    });
    if (!res.ok) throw new Error(`Privacy policy API failed: ${res.status}`);

    const json = await res.json();
    const data = json?.data ?? json;
    const sections = normalizeSections(data?.sections);
    if (!sections) return null;

    return {
        sections,
        effectiveDate: data.effective_date,
        lastUpdated: data.last_updated,
    };
};

export default function PrivacyPolicyScreen() {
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
                const result = await fetchPrivacyPolicy(controller.signal);
                if (result) {
                    setSections(result.sections);
                    setMeta({
                        effectiveDate: result.effectiveDate || DEFAULT_META.effectiveDate,
                        lastUpdated: result.lastUpdated || DEFAULT_META.lastUpdated,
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
                title={t("Privacy Policy")}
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
                    <Text style={styles.heroSubtitle}>{t("Privacy Policy")}</Text>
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

                <Text style={styles.footer}>
                    {t("By using Yuvaraj Connect, you agree to this Privacy Policy.")}
                </Text>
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
        fontSize: wp(3.5),
        color: "#64748B",
        textAlign: "center",
    },
});