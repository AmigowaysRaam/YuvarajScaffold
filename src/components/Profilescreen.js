// import { useEffect, useRef, useState } from "react";
// import { useTranslation } from "react-i18next";
// import {
//   Animated, Image, ScrollView, StyleSheet, Text, View
// } from "react-native";
// import Ionicons from "react-native-vector-icons/Ionicons";
// import { useDispatch, useSelector } from "react-redux";
// import { getStoredLanguage } from "../../app/i18ns";
// import { COLORS } from "../../app/resources/colors";
// import { hp, wp } from "../../app/resources/dimensions";

// import CommonHeader from "./CommonHeader";
// import { fetchData } from "./api/Api";
// import { setProfileDetails } from "./store/store";

// const ProfileScreen = () => {
//   const { t } = useTranslation();
//   const dispatch = useDispatch();
//   const profileDetails = useSelector(
//     (state) => state?.auth?.profileDetails?.data
//   );
//   const [loading, setLoading] = useState(true);
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scaleAnim = useRef(new Animated.Value(0.95)).current;
//   const skeletonAnim = useRef(new Animated.Value(0.3)).current;

//   const animateCard = () => {
//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 400,
//         useNativeDriver: true,
//       }),
//       Animated.spring(scaleAnim, {
//         toValue: 1,
//         friction: 6,
//         tension: 80,
//         useNativeDriver: true,
//       }),
//     ]).start();
//   };

//   const animateSkeleton = () => {
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(skeletonAnim, {
//           toValue: 0.6,
//           duration: 600,
//           useNativeDriver: false,
//         }),
//         Animated.timing(skeletonAnim, {
//           toValue: 0.3,
//           duration: 600,
//           useNativeDriver: false,
//         }),
//       ])
//     ).start();
//   };

//   const fetchProfile = async () => {
//     const lang = await getStoredLanguage();
//     if (profileDetails?.id && profileDetails?.photo) {
//       setLoading(false);
//       animateCard();
//       return;
//     }
//     try {
//       setLoading(true);
//       animateSkeleton();
//       const response = await fetchData("app-employee-view-profile", "POST", {
//         user_id: profileDetails?.id,
//         lang: lang,
//       });
//        console.log(JSON.stringify(response, null, 2));
//       // Alert.alert('',JSON.stringify(response));
//       if (response?.text === "Success") {
//         // Alert.alert(JSON.stringify(response?.data?.user_data));
//         dispatch(setProfileDetails({ data: response?.data?.user_data }));
//       }
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//       animateCard();
//     }
//   };
//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const formatDate = (dateString) => {
//     if (!dateString) return t("N/A");
//     const date = new Date(dateString);
//     return date.toLocaleString();
//   };

//   const infoData = [
//     { icon: "mail-outline", value: profileDetails?.email || t("N/A") },
//     {
//       icon: "id-card-outline",
//       value: `${profileDetails?.designation_name || ""}`,
//     },
//     {
//       icon: "call-outline",
//       value: `+91${profileDetails?.phone_number || ""}`,
//     },

//     {
//       icon: "checkmark-done-outline",
//       value: profileDetails?.is_verified || t("N/A"),
//     },
//     {
//       icon: "calendar-outline",
//       value: formatDate(profileDetails?.created),
//     },
//   ];
//   const departmentIcon = "business-outline";
//   const teamIcon = "people-outline";
//   return (
//     <View style={styles.container}>
//       <CommonHeader title={t("my_account")} showBackButton={false} />
//       <Animated.View
//         style={[styles.card, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
//       >
//         <ScrollView contentContainerStyle={{ paddingBottom: hp(10) }} showsVerticalScrollIndicator={true}>
//           {loading ? (
//             <View>
//               <View style={styles.loaderWrapper}>
//                 <Animated.View style={[styles.skeletonCircle, { opacity: skeletonAnim }]} />
//                 <View style={{ marginLeft: wp(3), flex: 1 }}>
//                   <Animated.View style={[styles.skeletonLineShort, { opacity: skeletonAnim }]} />
//                   <Animated.View style={[styles.skeletonLineLong, { opacity: skeletonAnim }]} />
//                   <Animated.View style={[styles.skeletonLineShort, { opacity: skeletonAnim }]} />
//                 </View>
//               </View>
//             </View>
//           ) : (
//             <View>
//               <View style={styles.topRow}>
//                 <View style={styles.profileIconWrapper}>
//                   <Image
//                     source={{ uri: profileDetails?.photo || "https://via.placeholder.com/150" }}
//                     style={styles.profileIcon}
//                   />
//                 </View>

//                 <View style={styles.profileText}>
//                   <Text style={styles.name}>
//                     {profileDetails?.admin_name || profileDetails?.full_name || ""}
//                   </Text>
//                   <Text style={styles.value}>
//                     {profileDetails?.employee_id || t("N/A")}
//                   </Text>
//                 </View>
//               </View>
//               <View style={styles.infoCard}>
//                 <Text style={styles.infoTitle}>{t("profile_info")}</Text>
//                 {infoData.map((item, index) => (
//                   <View key={index} style={styles.infoRow}>
//                     <Ionicons name={item.icon} size={wp(5)} color={COLORS.primary} />
//                     <Text style={styles.infoValue}>{item.value}</Text>
//                   </View>
//                 ))}
//               </View>
//               {profileDetails?.department_name?.trim().length > 0 && (
//                 <View style={styles.infoCard}>
//                   <Text style={styles.infoTitle}>{t('department')}</Text>
//                   <ScrollView style={{ maxHeight: hp(20) }} showsVerticalScrollIndicator={true}>
//                     <View style={styles.infoRow}>
//                       <Ionicons name={departmentIcon} size={wp(5)} color={COLORS.primary} />
//                       <Text style={styles.infoValue}>{profileDetails.department_name}</Text>
//                     </View>
//                   </ScrollView>
//                 </View>
//               )}
//               {Array.isArray(profileDetails?.teams) && profileDetails.teams.length > 0 ? (
//                 <View style={styles.infoCard}>
//                   <Text style={styles.infoTitle}>{t('team')}</Text>
//                   <ScrollView style={{ maxHeight: hp(20) }} showsVerticalScrollIndicator={true}>
//                     {profileDetails.teams.map((team, index) => (
//                       <View key={index} style={styles.infoRow}>
//                         <Ionicons name={teamIcon} size={wp(5)} color={COLORS.primary} />
//                         <Text style={styles.infoValue}>
//                           {typeof team === "string" ? team.trim() : String(team)}
//                         </Text>
//                       </View>
//                     ))}
//                   </ScrollView>
//                 </View>
//               ) : typeof profileDetails?.teams === "string" && profileDetails.teams.trim().length > 0 ? (
//                 <View style={styles.infoCard}>
//                   <Text style={styles.infoTitle}>{t('team')}</Text>
//                   <ScrollView style={{ maxHeight: hp(20) }} showsVerticalScrollIndicator={true}>
//                     {profileDetails.teams.split(",").map((team, index) => (
//                       <View key={index} style={styles.infoRow}>
//                         <Ionicons name={teamIcon} size={wp(5)} color={COLORS.primary} />
//                         <Text style={styles.infoValue}>{team.trim()}</Text>
//                       </View>
//                     ))}
//                   </ScrollView>
//                 </View>
//               ) : null}
//             </View>
//           )}
//         </ScrollView>
//       </Animated.View>
//     </View>
//   );
// };
// export default ProfileScreen;
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F7F8FA",
//   },
//   card: {
//     width: wp(95),
//     // maxHeight: hp(85),
//     backgroundColor: "#fff",
//     borderRadius: wp(4),
//     padding: wp(3),
//     alignSelf: "center",
//     marginTop: hp(1),
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   loaderWrapper: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   skeletonCircle: {
//     width: wp(18),
//     height: wp(18),
//     borderRadius: wp(9),
//     backgroundColor: COLORS.primary + "40",
//   },
//   skeletonLineShort: {
//     height: wp(4),
//     width: wp(30),
//     borderRadius: wp(1),
//     backgroundColor: COLORS.primary + "40",
//     marginBottom: wp(1),
//   },
//   skeletonLineLong: {
//     height: wp(4),
//     width: wp(45),
//     borderRadius: wp(1),
//     backgroundColor: COLORS.primary + "40",
//     marginBottom: wp(1),
//   },
//   topRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: hp(1),
//   },
//   profileIconWrapper: {
//     width: wp(12),
//     height: wp(12),
//     borderRadius: wp(9.5),
//     overflow: "hidden",
//     borderWidth: 1,
//     borderColor: COLORS.primary,
//     padding: wp(1),
//   },
//   profileIcon: {
//     width: "100%",
//     height: "100%",
//     borderRadius: wp(9),
//   },
//   profileText: {
//     marginLeft: wp(3),
//   },
//   name: {
//     fontSize: wp(4.2),
//     color: COLORS.primary,
//     fontFamily: "Poppins_700Bold",
//     textTransform: "capitalize",
//   },
//   value: {
//     fontSize: wp(3.5),
//     color: "#444",
//     fontFamily: "Poppins_500Medium",
//     marginTop: wp(1),
//   },
//   infoCard: {
//     marginTop: hp(1),
//   },
//   infoTitle: {
//     fontSize: wp(4),
//     fontFamily: "Poppins_600SemiBold",
//     marginBottom: hp(1),
//     color: "#333",
//   },
//   infoRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: hp(1),
//     borderBottomWidth: 0.5,
//     borderBottomColor: "#E6E6E6",
//   },
//   infoValue: {
//     fontSize: wp(3.5),
//     marginLeft: wp(3),
//     color: "#333",
//     fontFamily: "Poppins_400Regular",
//   },
// });



import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator, BackHandler, Image, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useDispatch, useSelector } from "react-redux";
import { getStoredLanguage } from "../../app/i18ns";
import { COLORS } from "../../app/resources/colors";
import { hp, wp } from "../../app/resources/dimensions";

import CommonHeader from "./CommonHeader";
import { fetchData } from "./api/Api";
import { setProfileDetails } from "./store/store";

// API value if it came, otherwise the static text
const show = (value, fallback = "Not available") => {
  const text = String(value ?? "").trim();
  return text ? text : fallback;
};

const formatDate = (value) => {
  const date = new Date(value);
  if (!value || isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

// Field list: [API key, label]. Secrets (password, mpin, tokens, face data) are left out on purpose.
const SECTIONS = [
  ["Personal information", [["employeeName","Name"],["gender","Gender"],["dateOfBirth","Date of birth"],["maritalStatus","Marital status"],["fatherOrHusbandName","Father / husband name"],["religion","Religion"],["caste","Caste"],["aadhaarNumber","Aadhaar number"],["panNumber","PAN number"],["addressProof","Address proof"]]],
  ["Contact details", [["email","Email"],["LoginEmail","Login email"],["mobileNumber","Mobile number"],["alternateMobileNumber","Alternate mobile"],["currentAddress","Current address"],["permanentAddress","Permanent address"]]],
  ["Work details", [["employee_id","Employee ID"],["empId","Emp ID"],["company_name","Company"],["department_name","Department"],["designation_name","Designation"],["teams","Team"],["reportingManager","Reporting manager"],["statusOfEmployee","Employee status"],["exployeeStatus","Current status"],["created","Joined on"]]],
  ["Salary details", [["salaryType","Salary type"],["salaryMode","Salary mode"],["basicSalary","Basic salary"],["hra","HRA"],["grossSalary","Gross salary"],["netSalary","Net salary"],["advanceAmount","Advance amount"],["advanceMonthlyDeduction","Advance monthly deduction"],["rdAmount","RD amount"]]],
  ["Bank and statutory", [["bankName","Bank name"],["accountNumber","Account number"],["ifscCode","IFSC code"],["isPfApplicable","PF applicable"],["uanNumber","UAN number"],["isEsiApplicable","ESI applicable"],["esicNumber","ESIC number"]]],
  ["Assets", [["mobileBrandName","Mobile brand"],["mobileImeNumber","Mobile IMEI"],["simNumber","SIM number"],["laptopbrandName","Laptop brand"],["serialNumber","Serial number"],["laptopAccessories","Laptop accessories"],["collectionMachineBrandName","Collection machine brand"],["collectionMachineNumber","Collection machine number"],["pendriveDetails","Pendrive"],["roomKey","Room key"],["roomLocationName","Room location"]]],
  ["Education and experience", [["education","Education"],["experience","Experience"],["certificateAttachment","Certificate"],["appointmentLetterDocument","Appointment letter"]]],
  ["Exit details", [["resignationLetterFile","Resignation letter"],["noticePeriodStatus","Notice period"],["exitInterviewConductedBy","Exit interview by"],["nocFormCompleted","NOC completed"],["isAssetsReturned","Assets returned"],["fullAndFinalSettlemntStatus","Final settlement"]]],
];

const FIELD_ICONS = {
  employeeName: "person-outline",
  gender: "male-female-outline",
  dateOfBirth: "gift-outline",
  maritalStatus: "heart-outline",
  fatherOrHusbandName: "people-outline",
  religion: "book-outline",
  caste: "people-circle-outline",
  aadhaarNumber: "card-outline",
  panNumber: "document-text-outline",
  addressProof: "image-outline",
  email: "mail-outline",
  LoginEmail: "log-in-outline",
  mobileNumber: "call-outline",
  alternateMobileNumber: "phone-portrait-outline",
  currentAddress: "home-outline",
  permanentAddress: "location-outline",
  employee_id: "id-card-outline",
  empId: "barcode-outline",
  company_name: "business-outline",
  department_name: "grid-outline",
  designation_name: "briefcase-outline",
  teams: "people-outline",
  reportingManager: "person-circle-outline",
  statusOfEmployee: "information-circle-outline",
  exployeeStatus: "pulse-outline",
  created: "calendar-outline",
  salaryType: "pricetag-outline",
  salaryMode: "swap-horizontal-outline",
  basicSalary: "cash-outline",
  hra: "home-outline",
  grossSalary: "wallet-outline",
  netSalary: "wallet-outline",
  advanceAmount: "cash-outline",
  advanceMonthlyDeduction: "remove-circle-outline",
  rdAmount: "save-outline",
  bankName: "business-outline",
  accountNumber: "card-outline",
  ifscCode: "code-slash-outline",
  isPfApplicable: "shield-checkmark-outline",
  uanNumber: "keypad-outline",
  isEsiApplicable: "medkit-outline",
  esicNumber: "keypad-outline",
  mobileBrandName: "phone-portrait-outline",
  mobileImeNumber: "barcode-outline",
  simNumber: "cellular-outline",
  laptopbrandName: "laptop-outline",
  serialNumber: "barcode-outline",
  laptopAccessories: "headset-outline",
  collectionMachineBrandName: "calculator-outline",
  collectionMachineNumber: "calculator-outline",
  pendriveDetails: "hardware-chip-outline",
  roomKey: "key-outline",
  roomLocationName: "location-outline",
  education: "school-outline",
  experience: "briefcase-outline",
  certificateAttachment: "ribbon-outline",
  appointmentLetterDocument: "document-attach-outline",
  resignationLetterFile: "document-outline",
  noticePeriodStatus: "time-outline",
  exitInterviewConductedBy: "person-outline",
  nocFormCompleted: "checkmark-done-outline",
  isAssetsReturned: "return-down-back-outline",
  fullAndFinalSettlemntStatus: "checkmark-circle-outline",
};

const SECTION_ICONS = {
  "Personal information": "person-outline",
  "Contact details": "call-outline",
  "Work details": "briefcase-outline",
  "Salary details": "cash-outline",
  "Bank and statutory": "card-outline",
  Assets: "laptop-outline",
  "Education and experience": "school-outline",
  "Exit details": "log-out-outline",
};

const DATE_KEYS = ["dateOfBirth", "created"];
const MASK_KEYS = ["aadhaarNumber", "accountNumber"];

// turns any API value into readable text
const toText = (value) => {
  if (value === true || value === "true") return "Yes";
  if (value === false || value === "false") return "No";
  if (Array.isArray(value)) return value.map(toText).filter(Boolean).join("\n");
  if (value && typeof value === "object") {
    return Object.entries(value)
      .filter(([key]) => key !== "_id" && key !== "id")
      .map(([, v]) => toText(v))
      .filter(Boolean)
      .join(", ");
  }
  return String(value ?? "").trim();
};

const getValue = (profile, key) => {
  const value = profile?.[key];
  if (DATE_KEYS.includes(key)) return show(formatDate(value));
  if (MASK_KEYS.includes(key) && value) return `XXXX ${String(value).slice(-4)}`;
  return show(toText(value));
};

const isImage = (value) =>
  /^https?:.*\.(png|jpe?g|webp)$/i.test(value) && !value.includes("localhost");

const Section = ({ title, rows }) => (
  <View style={styles.section}>
    <Text style={[styles.sectionTitle, styles.detailTitle]}>{title}</Text>
    {rows.map((row, index) => (
      <View key={row.label} style={[styles.row, index === rows.length - 1 && styles.lastRow]}>
        <View style={styles.iconBox}>
          <Ionicons name={row.icon} size={wp(5)} color={COLORS.primary} />
        </View>
        <View style={styles.rowText}>
          <Text style={styles.label}>{row.label}</Text>
          {isImage(row.value) ? (
            <Image source={{ uri: row.value }} style={styles.document} resizeMode="contain" />
          ) : (
            <Text style={styles.value}>{row.value}</Text>
          )}
        </View>
      </View>
    ))}
  </View>
);

const ProfileScreen = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const profile = useSelector((state) => state?.auth?.profileDetails?.data);

  const [loading, setLoading] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [openTitle, setOpenTitle] = useState(null); // null = main list
  const selected = SECTIONS.find(([title]) => title === openTitle);

  // phone back button returns to the list
  useEffect(() => {
    if (!openTitle) return;
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      setOpenTitle(null);
      return true;
    });
    return () => subscription.remove();
  }, [openTitle]);

  const fetchProfile = async () => {
    if (!profile?.id) return;
    try {
      setLoading(true);
      const lang = await getStoredLanguage();
      const response = await fetchData("app-employee-view-profile", "POST", {
        user_id: profile.id,
        lang,
      });
      if (response?.text === "Success" && response?.data?.user_data) {
        setPhotoFailed(false);
        dispatch(setProfileDetails({ data: response.data.user_data }));
      }
    } catch (error) {
      console.log("Profile API error:", error?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [profile?.id]);

  const name = show(profile?.employeeName || profile?.admin_name, "Employee");
  const photo = profile?.photo;
  // localhost images cannot open on a phone
  const hasPhoto = !!photo && !photo.includes("localhost") && !photoFailed;

  const verified = profile?.is_verified === true || profile?.is_verified === "true";

  return (
    <View style={styles.container}>
      <CommonHeader title={t("my_account")} showBackButton={false} />

      <ScrollView
        key={openTitle || "main"} // each page starts at the top
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchProfile} />}
      >
        {loading && !profile?.employeeName && !profile?.admin_name ? (
          <ActivityIndicator size="large" color={COLORS.primary} />
        ) : (
          selected ? (
            <>
              <TouchableOpacity style={styles.back} onPress={() => setOpenTitle(null)}>
                <Ionicons name="arrow-back" size={wp(5)} color={COLORS.primary} />
                <Text style={styles.backText}>Back</Text>
              </TouchableOpacity>
              <Section
                title={selected[0]}
                rows={selected[1].map(([key, label]) => ({
                  label,
                  icon: FIELD_ICONS[key],
                  value: getValue(profile, key),
                }))}
              />
            </>
          ) : (
            <>
              <View style={styles.hero}>
                <View style={styles.avatar}>
                  {hasPhoto ? (
                    <Image
                      source={{ uri: photo }}
                      style={styles.avatarImage}
                      onError={() => setPhotoFailed(true)}
                    />
                  ) : (
                    <Text style={styles.initial}>{name.charAt(0).toUpperCase()}</Text>
                  )}
                </View>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.empId}>
                  {show(profile?.employee_id || profile?.employeeId, "ID not available")}
                </Text>
                <View style={styles.badge}>
                  <Ionicons
                    name={verified ? "checkmark-circle" : "alert-circle"}
                    size={wp(4)}
                    color={verified ? "#1B8A4B" : "#B26A00"}
                  />
                  <Text style={[styles.badgeText, { color: verified ? "#1B8A4B" : "#B26A00" }]}>
                    {verified ? t("verified", "Verified") : t("not_verified", "Not verified")}
                  </Text>
                </View>
              </View>
              {SECTIONS.map(([title]) => (
                <TouchableOpacity
                  key={title}
                  style={[styles.section, styles.sectionHeader]}
                  onPress={() => setOpenTitle(title)}
                  activeOpacity={0.7}
                >
                  <View style={styles.menuLeft}>
                    <View style={styles.iconBox}>
                      <Ionicons name={SECTION_ICONS[title]} size={wp(5)} color={COLORS.primary} />
                    </View>
                    <Text style={styles.sectionTitle}>{title}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={wp(5)} color={COLORS.primary} />
                </TouchableOpacity>
              ))}
            </>
          )
        )}
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F5FA" },
  content: { padding: wp(4), paddingBottom: hp(14) },
  hero: {
    backgroundColor: COLORS.primary,
    borderRadius: wp(5),
    alignItems: "center",
    paddingVertical: hp(2.5),
    paddingHorizontal: wp(4),
  },
  avatar: {
    width: wp(22),
    height: wp(22),
    borderRadius: wp(11),
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: { width: "100%", height: "100%" },
  initial: { fontSize: wp(9), color: COLORS.primary, fontFamily: "Poppins_700Bold" },
  name: {
    marginTop: hp(1),
    fontSize: wp(5),
    color: "#fff",
    fontFamily: "Poppins_700Bold",
    textTransform: "capitalize",
    textAlign: "center",
  },
  empId: { fontSize: wp(3.5), color: "#E4E4F4", fontFamily: "Poppins_500Medium" },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: wp(5),
    paddingHorizontal: wp(3),
    paddingVertical: hp(0.4),
    marginTop: hp(1),
  },
  badgeText: { marginLeft: wp(1), fontSize: wp(3.2), fontFamily: "Poppins_600SemiBold" },
  section: {
    backgroundColor: "#fff",
    borderRadius: wp(4),
    paddingHorizontal: wp(4),
    marginTop: hp(1.5),
  },
  back: { flexDirection: "row", alignItems: "center", paddingVertical: hp(0.5) },
  backText: { marginLeft: wp(2), fontSize: wp(3.8), color: COLORS.primary, fontFamily: "Poppins_600SemiBold" },
  detailTitle: { paddingTop: hp(1.5) },
  menuLeft: { flexDirection: "row", alignItems: "center" },
  iconBox: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(3),
    backgroundColor: "#F0F0F8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: wp(3),
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: hp(1.2),
  },
  sectionTitle: { fontSize: wp(4), color: "#222", fontFamily: "Poppins_600SemiBold" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: hp(1.3),
    borderBottomWidth: 0.5,
    borderBottomColor: "#E6E6E6",
  },
  document: { width: "100%", height: hp(18), marginTop: hp(0.5) },
  lastRow: { borderBottomWidth: 0 },
  rowText: { flex: 1 },
  label: { fontSize: wp(3), color: "#777", fontFamily: "Poppins_400Regular" },
  value: { fontSize: wp(3.7), color: "#222", fontFamily: "Poppins_500Medium" },
});