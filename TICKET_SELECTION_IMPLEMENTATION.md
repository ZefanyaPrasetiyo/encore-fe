# Frontend Mock - Ticket Category & Benefit

## ✅ Implementasi Selesai

### 1. Type Definitions (`src/types/ticket.ts`)
```typescript
- Benefit: id, name, description, icon_url
- TicketCategory: id, event_id, name, price, quota, reserved_quota, sold_quota, is_active, benefits[]
- Event: id, title, description, start_date, end_date, venue, artist, banner_url, status, ticket_categories[]
- CartItem: categoryId, categoryName, price, quantity
- OrderSummary: items[], subtotal, discount, total
```

### 2. Components

#### `BenefitBadge.tsx`
- Menampilkan satu benefit dengan icon dan description
- Icon auto-select berdasarkan nama benefit (vip, lounge, gift, seating, meal)
- Tooltip on hover menampilkan deskripsi lengkap

#### `QuantitySelector.tsx`
- Input quantity dengan +/- buttons
- Validasi min/max stock
- Disabled state saat sold out
- Direct input support

#### `TicketCategoryCard.tsx`
- Menampilkan kategori dengan:
  - Nama kategori
  - Harga per tiket
  - Stock status (Available, Scarce, Sold Out)
  - Daftar benefits (jika ada)
  - Quantity selector
  - Subtotal untuk kategori ini
  - Alert jika sold out

#### `TicketSelection.tsx`
- Container utama yang menggabungkan:
  - Grid kategori tiket (2/3 width on desktop)
  - Order summary sidebar (1/3 width on desktop)
- State management untuk quantities
- Handle checkout action

#### `OrderSummary.tsx`
- Display cart items dengan breakdown harga
- Subtotal + discount calculation
- Total amount
- Checkout button
- Empty state message

### 3. Mock Data (`src/lib/mock-data.ts`)
Dua sample events:
- **Event 1**: Summer Music Festival (4 kategori: VIP Premium, Regular, Student, Family)
- **Event 2**: Indie Rock Night (2 kategori: Gold, Silver)

Setiap kategori punya:
- Price variasi
- Quota dengan reserved & sold tracking
- Benefits yang berbeda-beda

### 4. Public Event Detail Page (`src/app/events/[id]/page.tsx`)
- Fallback ke API dulu, jika gagal gunakan mock data
- Display banner, event info (date, time, venue, artist)
- Event description
- Ticket selection component
- Responsive layout

## 🎨 Design System Integration

Menggunakan brand colors dari DESIGN.md:
- Background: `#160720` (Encore Main)
- Elevated: `#4E326D` (Encore Background)  
- Accent: `#8F1330` (Encore Secondary)
- Text Primary: `#F5EFF7`
- Text Secondary: `#CBBCD6`
- Outline: `#7B5B9E`

## 🚀 Fitur-fitur

✅ Kategori tiket dengan pricing
✅ Stock tracking (quota - reserved - sold = available)
✅ Benefits display per kategori
✅ Quantity selector dengan validasi
✅ Real-time cart calculation
✅ Order summary sidebar
✅ Responsive grid layout
✅ Stock status indicator (Sold Out, Scarce, Available)
✅ Empty states handling
✅ Loading states
✅ Error handling

## 🔗 Backend API Integration (Real)

### Endpoints Digunakan:

#### 1. GET `/events/{id}` - Fetch event detail
```json
Response:
{
  "data": {
    "id": "uuid",
    "title": "Event Name",
    "description": "...",
    "start_date": "2026-12-20T18:00:00Z",
    "end_date": "2026-12-20T23:00:00Z",
    "venue": {
      "id": "uuid",
      "name": "Venue Name"
    },
    "artist": {
      "id": "uuid",
      "name": "Artist Name"
    },
    "banner_url": "https://...",
    "status": "published"
  }
}
```

#### 2. GET `/events/{eventId}/ticket-categories` - Fetch categories
```json
Response:
{
  "data": [
    {
      "id": "uuid",
      "event_id": "uuid",
      "name": "VIP",
      "price": 1500000,
      "quota": 100,
      "reserved_quota": 10,
      "sold_quota": 25,
      "is_active": true,
      "benefits": [
        {
          "id": "uuid",
          "name": "VIP Lounge Access",
          "description": "...",
          "icon_url": "..."
        }
      ],
      "created_at": "2026-12-01T00:00:00Z"
    }
  ]
}
```

#### 3. POST `/orders` - Create order untuk checkout
**Request:**
```json
{
  "event_id": "uuid",
  "items": [
    {
      "category_id": "uuid",
      "quantity": 2
    }
  ]
}
```

**Response:**
```json
{
  "data": {
    "id": "order-uuid",
    "event_id": "uuid",
    "total_amount": 3000000,
    "status": "pending",
    "items": [...]
  }
}
```

#### 4. GET `/benefits` - Get all benefits (optional, jika dibutuhkan)
```json
Response:
{
  "data": [
    {
      "id": "uuid",
      "name": "Benefit Name",
      "description": "...",
      "icon_url": "..."
    }
  ]
}
```

### Status Field Expected:
- `available = quota - reserved_quota - sold_quota`
- Jika `available <= 0` → Sold Out
- Jika `available < 10` → Scarce warning

### Error Handling:
- Event tidak ditemukan → 404
- Category tidak ditemukan → Return empty array
- Order creation failed → Proper error message

## 📱 Responsive Behavior

- **Mobile**: Single column (100% width)
- **Tablet**: 1 column dengan order summary di bawah
- **Desktop**: 2 columns grid (categories + sidebar summary)

## 🎯 Requirement untuk Backend Team

**PENTING:** FE sudah siap integrate real API, pastikan response format sesuai dengan spec di atas.

1. ✅ Endpoint `/events/{id}` return event detail + status
2. ✅ Endpoint `/events/{eventId}/ticket-categories` return array of categories dengan benefits
3. ✅ Endpoint `POST /orders` accept event_id + items, return order_id
4. ✅ Pastikan stock calculation: `available = quota - reserved_quota - sold_quota`

## 🧪 Testing

Akses public event page:
```
http://localhost:3000/events/{event_id}
```

Ganti `{event_id}` dengan ID event dari database.

**Expected Behavior:**
- ✅ Page load → fetch event detail + categories
- ✅ Tampilkan categories dengan benefits
- ✅ User select quantity → cart summary update
- ✅ Click checkout → create order via API
- ✅ Redirect ke checkout page (akan di-implement next)

## 📋 Files Created

| File | Purpose |
|------|---------|
| `src/types/ticket.ts` | TypeScript types untuk Event, Category, Benefit, Cart |
| `src/components/ticket/BenefitBadge.tsx` | Display individual benefit dengan icon |
| `src/components/ticket/QuantitySelector.tsx` | +/- input untuk quantity |
| `src/components/ticket/TicketCategoryCard.tsx` | Card untuk satu kategori |
| `src/components/ticket/TicketSelection.tsx` | Main component: grid + sidebar |
| `src/components/ticket/OrderSummary.tsx` | Sidebar dengan cart summary |
| `src/app/events/[id]/page.tsx` | Public event detail page |
| `src/lib/mock-data.ts` | Mock data (untuk backup testing) |
| `TICKET_SELECTION_IMPLEMENTATION.md` | Dokumentasi ini |

## ✅ API Methods Added

Di `src/lib/api.ts`:
- `getTicketCategories(eventId)` - GET `/events/{eventId}/ticket-categories`
- `createOrder(data)` - POST `/orders`
- `getOrder(orderId)` - GET `/orders/{orderId}`
- `cancelOrder(orderId)` - PATCH `/orders/{orderId}/cancel`
- `getBenefits()` - GET `/benefits`

---

**Status**: ✅ Real Backend Integration Ready
**Last Updated**: 2026-12-17T16:14:06.978Z
**Next Step**: Backend validate response format, FE ready to test
