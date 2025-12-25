const Coupon = require("../database/couponDB")

if ('coupons' === endpoint) {
    if (data.length === 0) return;
    console.log("::-> saveToDatabase: inserting coupons", data.length);
    for (const coupon of data) {
        try {
            await Coupon.updateOne(
                { coupon_id: coupon.id, siteId: storeId },
                {
                    siteId: storeId,
                    coupon_id: coupon.id,
                    code: coupon.code,
                    discount_type: coupon.discount_type,
                    amount: coupon.amount,
                    description: coupon.description,
                },
                { upsert: true }
            );
            
        } catch (e) {
            console.log("saveToDatabase: coupon", e.message);
        }
    }
}
