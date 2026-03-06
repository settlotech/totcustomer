import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    StatusBar,
    Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, SIZES, SHADOWS } from '../../utils/colors';
import { MOCK_USER } from '../../data/mockData';
import { logout as mockLogout } from '../../services/mockAuthService';
import { useAuth } from '../../context/AuthContext';

const STATUSBAR_HEIGHT = Platform.OS === 'android' ? StatusBar.currentHeight : 0;

const ProfileScreen = ({ navigation }) => {
    const { logout } = useAuth();
    const user = MOCK_USER;

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: () => {
                        mockLogout();
                        logout();
                    },
                },
            ]
        );
    };

    const MenuItem = ({ icon, title, subtitle, onPress, showBorder = true }) => (
        <TouchableOpacity
            style={[styles.menuItem, !showBorder && styles.menuItemNoBorder]}
            onPress={onPress}
            activeOpacity={0.7}>
            <View style={styles.menuIconContainer}>
                <Icon name={icon} size={20} color={COLORS.primary} />
            </View>
            <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{title}</Text>
                {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
            </View>
            <Icon name="chevron-forward" size={18} color={COLORS.mediumGray} />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.darkBg} translucent />

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={[styles.header, { paddingTop: STATUSBAR_HEIGHT + 20 }]}>
                    <View style={styles.headerRow}>
                        <View>
                            <Text style={styles.brandName}>THAMBI ORU TEA</Text>
                            <View style={styles.taglineRow}>
                                <View style={styles.taglineLine} />
                                <Text style={styles.tagline}>authentic taste</Text>
                                <View style={styles.taglineLine} />
                            </View>
                        </View>
                        <TouchableOpacity style={styles.settingsButton}>
                            <Icon name="settings-outline" size={22} color={COLORS.white} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    {/* Profile Card */}
                    <View style={styles.profileCard}>
                        <Text style={styles.sectionLabel}>Account Info</Text>

                        <View style={styles.profileRow}>
                            <View style={styles.avatarContainer}>
                                <Text style={styles.avatarText}>
                                    {user.name.charAt(0).toUpperCase()}
                                </Text>
                            </View>
                            <View style={styles.profileInfo}>
                                <Text style={styles.profileName}>{user.name}</Text>
                                <View style={styles.phoneRow}>
                                    <Icon name="call-outline" size={14} color={COLORS.mediumGray} />
                                    <Text style={styles.profilePhone}>{user.phone}</Text>
                                </View>
                            </View>
                            <TouchableOpacity style={styles.editButton}>
                                <Text style={styles.editText}>Edit</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Quick Stats */}
                    <View style={styles.statsRow}>
                        <View style={styles.statCard}>
                            <Icon name="receipt-outline" size={24} color={COLORS.primary} />
                            <Text style={styles.statValue}>12</Text>
                            <Text style={styles.statLabel}>Orders</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Icon name="star-outline" size={24} color={COLORS.secondary} />
                            <Text style={styles.statValue}>4.8</Text>
                            <Text style={styles.statLabel}>Rating</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Icon name="gift-outline" size={24} color={COLORS.primary} />
                            <Text style={styles.statValue}>3</Text>
                            <Text style={styles.statLabel}>Rewards</Text>
                        </View>
                    </View>

                    {/* Menu Sections */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>My Orders</Text>
                        <View style={styles.menuContainer}>
                            <MenuItem
                                icon="receipt-outline"
                                title="Order History"
                                onPress={() => navigation.navigate('Orders')}
                            />
                            <MenuItem
                                icon="heart-outline"
                                title="Favorites"
                                onPress={() => Alert.alert('Info', 'Favorites coming soon')}
                                showBorder={false}
                            />
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Settings</Text>
                        <View style={styles.menuContainer}>
                            <MenuItem
                                icon="location-outline"
                                title="Saved Addresses"
                                onPress={() => Alert.alert('Info', 'Saved addresses coming soon')}
                            />
                            <MenuItem
                                icon="notifications-outline"
                                title="Notifications"
                                onPress={() => Alert.alert('Info', 'Notifications coming soon')}
                            />
                            <MenuItem
                                icon="help-circle-outline"
                                title="Help & Support"
                                onPress={() => Alert.alert('Info', 'Help section coming soon')}
                                showBorder={false}
                            />
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>About</Text>
                        <View style={styles.menuContainer}>
                            <MenuItem
                                icon="information-circle-outline"
                                title="About Us"
                                onPress={() => Alert.alert('Thambioru Tea', 'Version 1.0.0\n\nAuthentic taste, fast delivery!')}
                            />
                            <MenuItem
                                icon="document-text-outline"
                                title="Terms & Privacy"
                                onPress={() => Alert.alert('Info', 'T&C coming soon')}
                                showBorder={false}
                            />
                        </View>
                    </View>

                    {/* Logout Button */}
                    <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                        <Icon name="log-out-outline" size={20} color={COLORS.error} />
                        <Text style={styles.logoutText}>Logout</Text>
                    </TouchableOpacity>

                    {/* Version */}
                    <Text style={styles.versionText}>Version 1.0.0</Text>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        backgroundColor: COLORS.darkBg,
        paddingHorizontal: SIZES.padding,
        paddingBottom: SIZES.paddingL,
        borderBottomLeftRadius: SIZES.radiusXL,
        borderBottomRightRadius: SIZES.radiusXL,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    brandName: {
        fontSize: SIZES.xlarge,
        fontWeight: '700',
        color: COLORS.white,
        letterSpacing: 2,
    },
    taglineRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 8,
    },
    taglineLine: {
        width: 20,
        height: 1,
        backgroundColor: COLORS.secondary,
    },
    tagline: {
        fontSize: SIZES.small,
        color: COLORS.secondary,
        fontStyle: 'italic',
    },
    settingsButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        paddingHorizontal: SIZES.padding,
        paddingTop: SIZES.padding,
        paddingBottom: 100,
    },
    profileCard: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SIZES.padding,
        marginBottom: SIZES.padding,
        ...SHADOWS.small,
    },
    sectionLabel: {
        fontSize: SIZES.small,
        color: COLORS.textSecondary,
        marginBottom: SIZES.paddingS,
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SIZES.paddingS,
    },
    avatarText: {
        fontSize: SIZES.xlarge,
        fontWeight: '600',
        color: COLORS.white,
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: SIZES.regular,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    phoneRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    profilePhone: {
        fontSize: SIZES.small,
        color: COLORS.textSecondary,
    },
    editButton: {
        paddingVertical: SIZES.paddingXS,
        paddingHorizontal: SIZES.paddingS,
    },
    editText: {
        fontSize: SIZES.medium,
        color: COLORS.primary,
        fontWeight: '600',
    },
    statsRow: {
        flexDirection: 'row',
        gap: SIZES.paddingS,
        marginBottom: SIZES.padding,
    },
    statCard: {
        flex: 1,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SIZES.paddingS,
        alignItems: 'center',
        ...SHADOWS.small,
    },
    statValue: {
        fontSize: SIZES.large,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginTop: 4,
    },
    statLabel: {
        fontSize: SIZES.xs,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    section: {
        marginBottom: SIZES.padding,
    },
    sectionTitle: {
        fontSize: SIZES.medium,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginBottom: SIZES.paddingS,
        marginLeft: SIZES.paddingXS,
    },
    menuContainer: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        overflow: 'hidden',
        ...SHADOWS.small,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SIZES.paddingS + 4,
        paddingHorizontal: SIZES.padding,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lightGray,
    },
    menuItemNoBorder: {
        borderBottomWidth: 0,
    },
    menuIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.primary + '15',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SIZES.paddingS,
    },
    menuContent: {
        flex: 1,
    },
    menuTitle: {
        fontSize: SIZES.regular,
        fontWeight: '500',
        color: COLORS.textPrimary,
    },
    menuSubtitle: {
        fontSize: SIZES.small,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.error + '10',
        paddingVertical: SIZES.padding,
        borderRadius: SIZES.radius,
        marginTop: SIZES.paddingS,
        gap: 8,
    },
    logoutText: {
        fontSize: SIZES.regular,
        fontWeight: '600',
        color: COLORS.error,
    },
    versionText: {
        textAlign: 'center',
        fontSize: SIZES.small,
        color: COLORS.mediumGray,
        marginTop: SIZES.paddingL,
    },
});

export default ProfileScreen;
