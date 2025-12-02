# 🔄 DATA FLOW DIAGRAMS (DFD)

Complete system process documentation for Unimart University Bookstore.

---

## Context Diagram (Level 0)

```
┌──────────────┐         ┌────────────────────┐         ┌──────────────┐
│              │         │                    │         │              │
│   STUDENT    │◄───────►│   UNIMART SYSTEM   │◄───────►│    ADMIN     │
│              │         │                    │         │              │
└──────────────┘         └────────────────────┘         └──────────────┘
                                  │
                                  │
                                  ▼
                          ┌──────────────┐
                          │   PAYMENT    │
                          │   GATEWAY    │
                          └──────────────┘
```

### External Entities
- **Student/Customer:** End users browsing and purchasing products
- **Admin/Staff:** System administrators managing inventory and orders
- **Payment Gateway:** External payment processor (Stripe, PayMaya, GCash)

---

## Level 1 DFD: Main System Processes

```
                    ┌─────────────────────────────────────────┐
                    │                                         │
      ┌─────────────▼─────┐                  ┌──────────────▼─────┐
      │   1.0             │                  │   2.0              │
      │   USER            │                  │   PRODUCT          │
      │   MANAGEMENT      │                  │   MANAGEMENT       │
      └─────────┬─────────┘                  └──────────┬─────────┘
                │                                       │
                │                                       │
                │         ┌──────────────┐             │
                └────────►│   DATABASE   │◄────────────┘
                          └───────┬──────┘
                                  │
          ┌───────────────────────┼───────────────────────┐
          │                       │                       │
  ┌───────▼──────┐      ┌────────▼────────┐     ┌───────▼────────┐
  │   3.0        │      │   4.0           │     │   5.0          │
  │   SHOPPING   │      │   ORDER         │     │   INVENTORY    │
  │   CART       │      │   PROCESSING    │     │   TRACKING     │
  └──────────────┘      └─────────────────┘     └────────────────┘
```

### Main Processes
1. **User Management** - Registration, authentication, profile management
2. **Product Management** - Browse, search, view products
3. **Shopping Cart** - Add, update, remove items
4. **Order Processing** - Checkout, payment, order fulfillment
5. **Inventory Tracking** - Stock management, low stock alerts

---

## Level 2 DFD: User Management (Process 1.0)

```
┌─────────────┐
│   STUDENT   │
└──────┬──────┘
       │
       │ Registration Data
       │
       ▼
┌──────────────────┐    User Info    ┌──────────────┐
│   1.1            │────────────────►│    Users     │
│   REGISTER USER  │                 │   Database   │
└──────────────────┘                 └──────────────┘
       │
       │ JWT Token
       │
       ▼
┌──────────────────┐
│   STUDENT        │
└──────┬───────────┘
       │
       │ Login Credentials
       │
       ▼
┌──────────────────┐    Verify       ┌──────────────┐
│   1.2            │◄───────────────►│    Users     │
│   AUTHENTICATE   │                 │   Database   │
└──────────────────┘                 └──────────────┘
       │
       │ JWT Token
       │
       ▼
┌──────────────────┐
│   STUDENT        │
└──────────────────┘
```

### Sub-processes
- **1.1 Register User:** Validate input, hash password, create account
- **1.2 Authenticate:** Verify credentials, generate JWT token
- **1.3 Update Profile:** Modify user information
- **1.4 Manage Addresses:** Save shipping addresses

**Data Stores:** Users Database

---

## Level 2 DFD: Product Management (Process 2.0)

```
┌─────────────┐
│   STUDENT   │
└──────┬──────┘
       │
       │ Search/Filter Query
       │
       ▼
┌──────────────────┐    Query        ┌──────────────┐
│   2.1            │────────────────►│   Products   │
│   BROWSE         │◄────────────────│   Database   │
│   PRODUCTS       │    Product List └──────────────┘
└──────────────────┘
       │
       │ Product Details
       │
       ▼
┌─────────────┐
│   STUDENT   │
└──────┬──────┘
       │
       │ Product ID
       │
       ▼
┌──────────────────┐    Get Product  ┌──────────────┐
│   2.2            │────────────────►│   Products   │
│   VIEW PRODUCT   │◄────────────────│   Database   │
│   DETAILS        │    Product Data └──────┬───────┘
└──────────────────┘                       │
       │                                   │
       │ Reviews                           │
       └───────────────────────────────────┘
       
┌─────────────┐
│   ADMIN     │
└──────┬──────┘
       │
       │ Product Data
       │
       ▼
┌──────────────────┐    Insert/Update ┌──────────────┐
│   2.3            │─────────────────►│   Products   │
│   MANAGE         │                  │   Database   │
│   PRODUCTS       │                  └──────────────┘
└──────────────────┘
```

### Sub-processes
- **2.1 Browse Products:** Filter, search, paginate product listings
- **2.2 View Product Details:** Display full product information, reviews, ratings
- **2.3 Manage Products (Admin):** Create, update, delete products

**Data Stores:** Products Database, Categories Database, Reviews Database

---

## Level 2 DFD: Shopping Cart (Process 3.0)

```
┌─────────────┐
│   STUDENT   │
└──────┬──────┘
       │
       │ Product ID, Quantity
       │
       ▼
┌──────────────────┐                 ┌──────────────┐
│   3.1            │────Check Stock──►│   Products   │
│   ADD TO CART    │                 │   Database   │
└──────┬───────────┘                 └──────────────┘
       │
       │ Insert Cart Item
       │
       ▼
┌──────────────────┐
│      Cart        │
│    Database      │
└──────┬───────────┘
       │
       │ Get Cart Items
       │
       ▼
┌──────────────────┐    Cart Data    ┌──────────────┐
│   3.2            │◄────────────────│     Cart     │
│   VIEW CART      │                 │   Database   │
└──────┬───────────┘                 └──────────────┘
       │
       │ Cart Summary
       │
       ▼
┌─────────────┐
│   STUDENT   │
└──────┬──────┘
       │
       │ Update Quantity
       │
       ▼
┌──────────────────┐    Update       ┌──────────────┐
│   3.3            │────────────────►│     Cart     │
│   UPDATE CART    │                 │   Database   │
└──────────────────┘                 └──────────────┘
```

### Sub-processes
- **3.1 Add to Cart:** Verify stock, add item to cart
- **3.2 View Cart:** Display cart contents, calculate totals
- **3.3 Update Cart:** Change quantities, remove items
- **3.4 Clear Cart:** Empty cart (after checkout or manually)

**Data Stores:** Cart Database, Products Database

---

## Level 2 DFD: Order Processing (Process 4.0)

```
┌─────────────┐
│   STUDENT   │
└──────┬──────┘
       │
       │ Cart Items + Shipping Info
       │
       ▼
┌──────────────────┐    Get Cart     ┌──────────────┐
│   4.1            │◄────────────────│     Cart     │
│   INITIATE       │                 │   Database   │
│   CHECKOUT       │                 └──────────────┘
└──────┬───────────┘
       │
       │ Calculate Totals
       │
       ▼
┌──────────────────┐
│   4.2            │    Payment Request
│   PROCESS        │────────────────►┌──────────────┐
│   PAYMENT        │                 │   Payment    │
└──────┬───────────┘◄────────────────│   Gateway    │
       │                Payment Result└──────────────┘
       │
       │ Create Order
       │
       ▼
┌──────────────────┐    Insert Order ┌──────────────┐
│   4.3            │────────────────►│    Orders    │
│   CREATE ORDER   │                 │   Database   │
└──────┬───────────┘                 └──────┬───────┘
       │                                    │
       │ Update Stock                       │ Order ID
       │                                    │
       ▼                                    │
┌──────────────────┐                        │
│    Products      │                        │
│    Database      │                        │
└──────────────────┘                        │
       │                                    │
       │ Clear Cart                         │
       │                                    │
       ▼                                    │
┌──────────────────┐                        │
│      Cart        │                        │
│    Database      │                        │
└──────────────────┘                        │
       │                                    │
       │ Confirmation                       │
       │                                    │
       ▼                                    ▼
┌─────────────┐                     ┌──────────────┐
│   STUDENT   │                     │    ADMIN     │
└─────────────┘                     └──────┬───────┘
                                           │
                                           │ Update Status
                                           │
                                           ▼
                                    ┌──────────────────┐
                                    │   4.4            │
                                    │   FULFILL        │
                                    │   ORDER          │
                                    └──────────────────┘
```

### Sub-processes
- **4.1 Initiate Checkout:** Collect shipping information, calculate totals
- **4.2 Process Payment:** Integrate with payment gateway
- **4.3 Create Order:** Generate order record, update inventory, clear cart
- **4.4 Fulfill Order:** Update order status (processing → shipped → delivered)
- **4.5 Cancel Order:** Process cancellations and refunds

**Data Stores:** Orders Database, Order Items Database, Cart Database, Products Database

---

## Level 2 DFD: Inventory Tracking (Process 5.0)

```
┌─────────────┐
│    ADMIN    │
└──────┬──────┘
       │
       │ Stock Update
       │
       ▼
┌──────────────────┐    Update Stock ┌──────────────┐
│   5.1            │────────────────►│   Products   │
│   RESTOCK        │                 │   Database   │
│   PRODUCTS       │                 └──────┬───────┘
└──────────────────┘                        │
       │                                    │ Log Change
       │                                    │
       ▼                                    ▼
┌──────────────────┐                 ┌──────────────┐
│   Inventory      │                 │  Inventory   │
│   Log            │◄────────────────│    Logs      │
└──────────────────┘                 │   Database   │
                                     └──────────────┘
                                           │
┌─────────────┐                            │
│    ADMIN    │                            │ Check Threshold
└──────┬──────┘                            │
       │                                   ▼
       │ Low Stock Report           ┌──────────────────┐
       │◄───────────────────────────│   5.2            │
       │                            │   MONITOR        │
       │                            │   STOCK LEVELS   │
       │                            └──────────────────┘
       │
       ▼
┌──────────────────┐
│   5.3            │
│   GENERATE       │
│   ALERTS         │
└──────────────────┘
```

### Sub-processes
- **5.1 Restock Products:** Update inventory quantities
- **5.2 Monitor Stock Levels:** Check for low stock items
- **5.3 Generate Alerts:** Notify admin of low stock
- **5.4 Inventory Audit:** Track all stock changes

**Data Stores:** Products Database, Inventory Logs Database

---

## Key Data Flows

### Authentication Flow
```
User Input → Validate → Hash Password → Store/Check DB → Generate JWT → Return Token
```

### Product Search Flow
```
Search Query → Parse Filters → Query Database → Format Results → Return JSON
```

### Cart to Order Flow
```
Cart Items → Validate Stock → Calculate Totals → Process Payment → 
Create Order → Update Inventory → Clear Cart → Send Confirmation
```

### Inventory Update Flow
```
Stock Change → Validate → Update Product → Log Change → 
Check Threshold → Trigger Alert (if needed)
```

---

## Data Stores Summary

| Data Store | Contents | Accessed By |
|------------|----------|-------------|
| Users | User accounts, credentials, profiles | 1.0, 4.0 |
| Products | Product catalog, pricing, stock | 2.0, 3.0, 4.0, 5.0 |
| Categories | Product categories, hierarchy | 2.0 |
| Cart | Shopping cart items | 3.0, 4.0 |
| Orders | Order headers | 4.0 |
| Order Items | Order line items | 4.0 |
| Reviews | Product reviews, ratings | 2.0 |
| Inventory Logs | Stock change audit trail | 5.0 |
| Addresses | Saved shipping addresses | 1.0, 4.0 |

---

## System Boundaries

**Included:**
- User registration and authentication
- Product catalog management
- Shopping cart functionality
- Order processing and tracking
- Inventory management
- Admin dashboard

**Excluded (External Systems):**
- Payment processing (handled by payment gateway)
- Email delivery (handled by email service)
- Shipping logistics (handled by courier)

---

**Document Version:** 1.0.0  
**Last Updated:** December 2024
