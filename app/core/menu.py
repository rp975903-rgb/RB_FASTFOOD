# ============================================================
# RB SMARTORDER
# MENU CONFIGURATION
# ============================================================

def item(
    item_id,
    name,
    price,
    category,
    butter=False,
    butter_only=False,
):
    """
    Create a menu item.

    price:
        Normal item price

    butter:
        True  -> Butter option available
        False -> Butter option not available

    butter_only:
        True -> Item is available only as butter preparation
    """

    data = {
        "id": item_id,
        "name": name,
        "category": category,
        "price": price,
        "available": True,
        "butter_available": butter,
        "butter_only": butter_only,
    }

    # Butter price = normal price + ₹40
    if butter:
        data["butter_price"] = price + 40

    return data


MENU_ITEMS = [

    # ========================================================
    # 🥘 BHAJI PAV
    # ========================================================

    item(1, "Bhajipav", 120, "Bhaji Pav", butter=True),

    item(2, "Pulav", 120, "Bhaji Pav", butter=True),

    item(3, "Jain Bhajipav", 130, "Bhaji Pav", butter=True),

    item(4, "Jain Pulav", 130, "Bhaji Pav", butter=True),

    item(5, "Boil Bhajipav", 140, "Bhaji Pav", butter=True),

    item(6, "Lasaniya Bhajipav", 140, "Bhaji Pav", butter=True),

    item(7, "Lasaniya Pulav", 140, "Bhaji Pav", butter=True),

    item(8, "Boil Pulav", 140, "Bhaji Pav", butter=True),

    # 🔥 BUTTER ONLY
    item(
        9,
        "Bombay Special Bhajipav",
        250,
        "Bhaji Pav",
        butter_only=True,
    ),

    # 🔥 BUTTER ONLY
    item(
        10,
        "Bombay Special Pulav",
        250,
        "Bhaji Pav",
        butter_only=True,
    ),

    item(11, "Double Fry Bhajipav", 140, "Bhaji Pav", butter=True),

    item(12, "Double Fry Pulav", 140, "Bhaji Pav", butter=True),

    item(13, "Lasniya Pav", 130, "Bhaji Pav", butter=True),

    item(14, "Lasniya Chatni", 110, "Bhaji Pav", butter=True),


    # ========================================================
    # 🥞 DOSA HOUSE
    # ========================================================

    # ---------------- PLAIN DOSA ----------------

    item(15, "Plain Dosa", 90, "Dosa", butter=True),

    item(16, "Mysore Plain Dosa", 100, "Dosa", butter=True),

    item(17, "Schezwan Plain Dosa", 110, "Dosa", butter=True),

    item(18, "Paper Plain Dosa", 120, "Dosa", butter=True),


    # ---------------- MASALA DOSA ----------------

    item(19, "Masala Dosa", 120, "Dosa", butter=True),

    item(20, "Mysore Masala Dosa", 130, "Dosa", butter=True),

    item(21, "Schezwan Masala Dosa", 130, "Dosa", butter=True),

    item(22, "Chinese Dosa", 140, "Dosa", butter=True),

    item(23, "Chinese Masala Mix Dosa", 150, "Dosa", butter=True),

    item(24, "Spring Dosa", 140, "Dosa", butter=True),

    item(25, "Spring Masala Mix Dosa", 140, "Dosa", butter=True),

    item(26, "Chinese Spring Dosa", 150, "Dosa", butter=True),


    # ---------------- SPECIAL DOSA ----------------

    item(27, "Paneer Bhurji Dosa", 160, "Dosa", butter=True),

    item(28, "Stuffed Dosa", 150, "Dosa", butter=True),

    item(29, "Cheese Bhurji Dosa", 160, "Dosa", butter=True),

    item(30, "Ghotala Dosa", 250, "Dosa", butter=True),

    # 🔥 If this is your Bombay/RB special dosa,
    # you can change butter=True to butter_only=True.
    item(
        31,
        "RB Special Combo Dosa",
        300,
        "Dosa",
        butter=True,
    ),


    # ---------------- UTTPAM ----------------

    item(32, "Plain Uttpam", 100, "Dosa", butter=True),

    item(33, "Tomato Uttpam", 120, "Dosa", butter=True),

    item(34, "Masala Uttpam", 130, "Dosa", butter=True),

    item(35, "Onion Uttpam", 120, "Dosa", butter=True),

    item(36, "Mix Uttpam", 130, "Dosa", butter=True),

    item(37, "Chinese Uttpam", 140, "Dosa", butter=True),


    # ========================================================
    # 🍜 CHINESE
    # ========================================================
    # ❌ NO BUTTER OPTION
    # ========================================================

    # ---------------- NOODLES ----------------

    item(38, "Hakka Noodles", 120, "Chinese"),

    item(39, "Masala Hakka Noodles", 130, "Chinese"),

    item(40, "Manchurian Noodles", 120, "Chinese"),

    item(41, "plain Noodles", 100, "Chinese"),


    item(42, "Schezwan Hakka Noodles", 120, "Chinese"),

    item(43, "Schezwan Manchurian Noodles", 130, "Chinese"),

    item(44, "Chili Garlic Noodles", 150, "Chinese"),

    item(45, "Chili Garlic Manchurian Noodles", 160, "Chinese"),

    item(46, "Paneer Noodles", 140, "Chinese"),

    item(47, "Paneer Manchurian Noodles", 140, "Chinese"),

    item(
        48,
        "Schezwan Paneer Manchurian Noodles",
        160,
        "Chinese",
    ),


    # ---------------- RICE ----------------

    item(49, "Fried Rice", 110, "Chinese"),

    item(50, "Manchurian Rice", 120, "Chinese"),

    item(51, "Schezwan Rice", 120, "Chinese"),

    item(52, "Schezwan Manchurian Rice", 130, "Chinese"),

    item(53, "Paneer Rice", 150, "Chinese"),

    item(54, "Triple Rice", 140, "Chinese"),

    item(55, "Triple Rice with Greavy", 150, "Chinese"),

    item(56, "Paneer Chili Rice", 150, "Chinese"),


    # ---------------- SOUP & MANCHURIAN ----------------

    item(57, "Veg. Soup", 80, "Chinese"),

    item(58, "Manchurian Soup", 90, "Chinese"),

    item(59, "Hot & Sour Soup", 80, "Chinese"),

    item(60, "Manchau Soup", 80, "Chinese"),

    item(61, "Manchurian Dry", 120, "Chinese"),

    item(62, "Manchurian Greavy", 120, "Chinese"),

    item(63, "Paneer Manchurian Dry", 140, "Chinese"),


    # ---------------- SPECIAL CHINESE ----------------

    item(64, "Chinese Chopsy", 160, "Chinese"),

    item(65, "Chinese Bhel", 140, "Chinese"),

    item(66, "American Chopsy", 160, "Chinese"),

    item(67, "Paneer Chili Dry & Greavy", 160, "Chinese"),

    item(68, "Chinese Sizzler", 250, "Chinese"),

    item(69, "Chinese Combo", 300, "Chinese"),


    # ========================================================
    # 🫓 PARATHA
    # ========================================================

    # ---------------- ALOO PARATHA ----------------

    item(70, "Aloo Paratha", 60, "Paratha", butter=True),

    item(71, "Aloo Onion Paratha", 70, "Paratha", butter=True),

    item(72, "Onion Paratha", 70, "Paratha", butter=True),

    item(73, "Cabbage Paratha", 70, "Paratha", butter=True),

    item(74, "Aloo Cabbage Paratha", 70, "Paratha", butter=True),

    item(75, "Onion Cabbage Paratha", 70, "Paratha", butter=True),

    item(76, "Mix Paratha", 100, "Paratha", butter=True),


    # ---------------- CHEESE PARATHA ----------------

    item(77, "Aloo Cheese Paratha", 110, "Paratha", butter=True),

    item(78, "Aloo Onion Cheese Paratha", 120, "Paratha", butter=True),

    item(79, "Onion Cheese Paratha", 110, "Paratha", butter=True),

    item(80, "Cabbage Cheese Paratha", 110, "Paratha", butter=True),

    item(81, "Cabbage Onion Cheese Paratha", 120, "Paratha", butter=True),

    item(82, "Mix Cheese Paratha", 130, "Paratha", butter=True),

    item(83, "Cheese Paratha", 130, "Paratha", butter=True),


    # ---------------- GARLIC PARATHA ----------------

    item(84, "Garlic Cheese Paratha", 130, "Paratha", butter=True),

    item(85, "Onion Cheese Paratha", 100, "Paratha", butter=True),

    item(86, "Onion Garlic Cheese Paratha", 140, "Paratha", butter=True),

    item(87, "Garlic Cheese Mix Paratha", 140, "Paratha", butter=True),

    item(88, "Chili Garlic Cheese Paratha", 150, "Paratha", butter=True),

    item(
        89,
        "Garlic Chili Mix Veg. Paneer Cheese Paratha",
        170,
        "Paratha",
        butter=True,
    ),

    # 🔥 BUTTER ONLY
    item(
        90,
        "Bombay Special Paratha",
        200,
        "Paratha",
        butter_only=True,
    ),


    # ========================================================
    # 🥤 OTHERS
    # ========================================================
    # ❌ NO BUTTER
    # ========================================================

    item(91, "Coca Cola", 15, "Others"),

    item(92, "Sprite", 15, "Others"),

    item(93, "Thums Up", 15, "Others"),

    item(94, "Maja", 20, "Others"),

    item(95, "Masala Chaas", 20, "Others"),

    item(96, "Small Water Bottle", 10, "Others"),

    item(97, "Big Water Bottle", 20, "Others"),

    item(98, "Roasted Papad", 15, "Others"),

    item(99, "Fry Papad", 20, "Others"),

    item(100, "Masala Papad", 50, "Others"),

    item(101, "Extra Cheese", 60, "Others"),
]