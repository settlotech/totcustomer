import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    StatusBar,
    Platform,
    Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import * as Animatable from 'react-native-animatable';
import { COLORS, SIZES, SHADOWS } from '../../utils/colors';
import { useCart } from '../../context/CartContext';

const STATUSBAR_HEIGHT = Platform.OS === 'android' ? StatusBar.currentHeight : 0;

const CartScreen = ({ navigation }) => {
    const { cart, addToCart, removeFromCart, clearCart, getCartTotal, getCartCount } = useCart();
    const cartItems = Object.values(cart);

    const handlePlaceOrder = () => {
        if (cartItems.length === 0) return;

        const newOrder = {
            id: 'ORD' + Math.floor(Math.random() * 10000),
            status: 'pending',
            items: cartItems,
            totalAmount: getCartTotal(),
            createdAt: new Date().toISOString(),
        };

        Alert.alert(
            'Place Order',
            'Are you sure you want to place this order?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Confirm',
                    onPress: () => {
                        clearCart();
                        navigation.navigate('TrackOrder', { order: newOrder });
                    },
                },
            ]
        );
    };

    const renderCartItem = ({ item, index }) => (
        <Animatable.View animation="fadeInRight" delay={index * 100} style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>₹{item.price}</Text>
                <View style={styles.quantityContainer}>
                    <TouchableOpacity
                        style={styles.qtyButton}
                        onPress={() => removeFromCart(item.id)}>
                        <Icon name="remove" size={18} color={COLORS.primary} />
                    </TouchableOpacity>
                    <Text style={styles.quantity}>{item.quantity}</Text>
                    <TouchableOpacity
                        style={styles.qtyButton}
                        onPress={() => addToCart(item)}>
                        <Icon name="add" size={18} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>
            </View>
            <View style={styles.itemRight}>
                <Text style={styles.itemTotal}>₹{item.price * item.quantity}</Text>
                <TouchableOpacity onPress={() => {
                    // Logic to fully remove item if needed, but removeFromCart(id) 
                    // handles decrementing. Let's add a clear item function to context later
                    // For now, let's just use the decrement
                }}>
                </TouchableOpacity>
            </View>
        </Animatable.View>
    );

    const renderEmptyCart = () => (
        <View style={styles.emptyContainer}>
            <View style={styles.emptyIconContainer}>
                <Icon name="cart-outline" size={80} color={COLORS.gray} />
            </View>
            <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
            <Text style={styles.emptySubtitle}>Add some delicious tea and snacks to get started!</Text>
            <TouchableOpacity
                style={styles.browseButton}
                onPress={() => navigation.navigate('Menu')}>
                <Text style={styles.browseButtonText}>Browse Menu</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.darkBg} translucent />

            {/* Header */}
            <View style={[styles.header, { paddingTop: STATUSBAR_HEIGHT + 20 }]}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}>
                    <Icon name="arrow-back" size={24} color={COLORS.white} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Cart</Text>
                <TouchableOpacity
                    style={styles.clearButton}
                    onPress={() => cartItems.length > 0 && clearCart()}>
                    <Text style={styles.clearButtonText}>{cartItems.length > 0 ? 'Clear' : ''}</Text>
                </TouchableOpacity>
            </View>

            {cartItems.length > 0 ? (
                <>
                    <FlatList
                        data={cartItems}
                        keyExtractor={(item) => item.id}
                        renderItem={renderCartItem}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                    />

                    {/* Footer / Summary */}
                    <Animatable.View animation="slideInUp" duration={400} style={styles.footer}>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Items ({getCartCount()})</Text>
                            <Text style={styles.summaryValue}>₹{getCartTotal()}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Delivery Fee</Text>
                            <Text style={[styles.summaryValue, { color: COLORS.primary }]}>FREE</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.summaryRow}>
                            <Text style={styles.totalLabel}>Grand Total</Text>
                            <Text style={styles.totalValue}>₹{getCartTotal()}</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.placeOrderButton}
                            onPress={handlePlaceOrder}>
                            <Text style={styles.placeOrderText}>Place Order</Text>
                            <Icon name="arrow-forward" size={20} color={COLORS.white} />
                        </TouchableOpacity>
                    </Animatable.View>
                </>
            ) : (
                renderEmptyCart()
            )}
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SIZES.padding,
        paddingBottom: SIZES.paddingL,
        borderBottomLeftRadius: SIZES.radiusXL,
        borderBottomRightRadius: SIZES.radiusXL,
    },
    headerTitle: {
        fontSize: SIZES.xlarge,
        fontWeight: '700',
        color: COLORS.white,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    clearButton: {
        paddingHorizontal: 10,
    },
    clearButtonText: {
        color: COLORS.white,
        fontWeight: '600',
        fontSize: SIZES.small,
    },
    listContent: {
        padding: SIZES.padding,
        paddingBottom: 200,
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SIZES.paddingS,
        marginBottom: SIZES.paddingS,
        alignItems: 'center',
        ...SHADOWS.small,
    },
    itemImage: {
        width: 70,
        height: 70,
        borderRadius: SIZES.radius,
        backgroundColor: COLORS.lightGray,
    },
    itemInfo: {
        flex: 1,
        marginLeft: 12,
    },
    itemName: {
        fontSize: SIZES.medium,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    itemPrice: {
        fontSize: SIZES.small,
        color: COLORS.textSecondary,
        marginBottom: 8,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    qtyButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: COLORS.primary + '15',
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantity: {
        fontSize: SIZES.medium,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    itemRight: {
        alignItems: 'flex-end',
        paddingRight: 4,
    },
    itemTotal: {
        fontSize: SIZES.regular,
        fontWeight: '700',
        color: COLORS.primary,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: COLORS.white,
        borderTopLeftRadius: SIZES.radiusXL,
        borderTopRightRadius: SIZES.radiusXL,
        padding: SIZES.padding,
        paddingBottom: Platform.OS === 'ios' ? 40 : SIZES.padding,
        ...SHADOWS.large,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    summaryLabel: {
        fontSize: SIZES.regular,
        color: COLORS.textSecondary,
    },
    summaryValue: {
        fontSize: SIZES.regular,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.lightGray,
        marginVertical: 12,
    },
    totalLabel: {
        fontSize: SIZES.large,
        fontWeight: '700',
        color: COLORS.textPrimary,
    },
    totalValue: {
        fontSize: SIZES.xxlarge,
        fontWeight: '800',
        color: COLORS.primary,
    },
    placeOrderButton: {
        backgroundColor: COLORS.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SIZES.padding,
        borderRadius: SIZES.radius,
        marginTop: 20,
        gap: 10,
        ...SHADOWS.medium,
    },
    placeOrderText: {
        color: COLORS.white,
        fontSize: SIZES.large,
        fontWeight: '700',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SIZES.paddingXL,
    },
    emptyIconContainer: {
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: COLORS.lightGray,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: SIZES.xlarge,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 10,
    },
    emptySubtitle: {
        fontSize: SIZES.regular,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 30,
    },
    browseButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: SIZES.padding,
        paddingHorizontal: SIZES.paddingXL,
        borderRadius: SIZES.radius,
    },
    browseButtonText: {
        color: COLORS.white,
        fontSize: SIZES.medium,
        fontWeight: '600',
    },
});

export default CartScreen;
