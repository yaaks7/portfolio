<!-- Generated from the comments in library by tools/build-docs.mjs. Do not edit. -->

# Shop

Products, carts and orders.

`import { Cart, OptionPicker } from '@/ds/shop'`

## Cart

What the person is about to buy, with the counts.

- Use it when: The page of the cart, or a Drawer. Put OrderSummary next to it, or in the footer of the Drawer.
- Not for: An order that is already paid: use List with `lead`.

```tsx
const [lines, setLines] = useState<CartLine[]>([
  { id: 'lamp', name: 'Desk lamp', note: 'Good condition, from Robin', src: '/room.jpg', href: '/lamp', price: 40, count: 1, max: 1 },
  { id: 'print', name: 'Harbour, print', note: '30 × 40 cm', src: '/harbour.jpg', href: '/print', price: 29.5, was: 40, count: 2, max: 3, problem: 'Only 3 left.' },
])
<Cart label="Cart" currency="EUR" lines={lines} onCount={(id, count) => setLines(lines.map((l) => (l.id === id ? { ...l, count } : l)))} onRemove={(id) => setLines(lines.filter((l) => l.id !== id))} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Read by screen readers. |
| `lines` required | `CartLine[]` |  |  |
| `currency` required | `string` |  | EUR, USD, GBP… |
| `onCount` required | `(id: string, count: number) => void` |  |  |
| `onRemove` required | `(id: string) => void` |  |  |
| `empty` | `{ title: string; text?: string; action?: ReactNode }` |  | What to do when nothing is in it. |

## OptionPicker

The size, the color, the model of a product. What is out of stock stays visible, crossed out.

- Use it when: The page of a product, two or three in a row.
- Not for: A choice that needs an explanation: use ChoiceCards. More than twelve: use Select.

```tsx
<OptionPicker label="Size" name="size" defaultValue="m" options={[{ value: 's', label: 'S' }, { value: 'm', label: 'M' }, { value: 'l', label: 'L' }, { value: 'xl', label: 'XL', soldOut: true }]} />
<OptionPicker label="Color" name="color" defaultValue="ink" options={[{ value: 'ink', label: 'Ink', color: '#16181d' }, { value: 'sand', label: 'Sand', color: '#d9c9a8' }, { value: 'moss', label: 'Moss', color: '#5b6a4a' }, { value: 'brick', label: 'Brick', color: '#a8492f', soldOut: true }]} />
<OptionPicker label="Size" error="Choose a size first." options={[{ value: '40', label: '40' }, { value: '41', label: '41' }, { value: '42', label: '42' }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Always visible. Never use the placeholder as a label. |
| `hint` | `ReactNode` |  | One line of help under the field. The error replaces it. |
| `error` | `ReactNode` |  | Says what is wrong and how to fix it. Setting it puts the field in error. |
| `optional` | `boolean` |  | Adds "optional" to the label. Required fields carry no mark. |
| `hideLabel` | `boolean` |  | Hides the label on screen but keeps it for screen readers. Only when the place makes it obvious, such as a search. |
| `disabled` | `boolean` |  |  |
| `name` | `string` |  | Key of the value in the form. |
| `options` required | `{ value: string; label: string; /** The real color of the product. Shows a patch, and the name next to the title. */ color?: string; soldOut?: boolean }[]` |  |  |
| `value` | `string \| null` |  | `null` until people choose. Without it, the picker keeps its own value. |
| `defaultValue` | `string` |  |  |
| `onChange` | `(value: string) => void` |  |  |

## OrderSummary

What the order costs, line by line, then the total and the button.

- Use it when: Next to a Cart, and again on the last step before paying.
- Not for: An invoice with many lines: use DataTable.

```tsx
<OrderSummary currency="EUR" total={104.9} rows={[{ label: '3 items', amount: 99 }, { label: 'Delivery', amount: 5.9, note: 'Tomorrow before noon' }, { label: 'Welcome', amount: -10 }, { label: 'Protection', amount: 10 }]}
  action={<Button variant="primary" full>Go to payment</Button>} note="You can send it back within 14 days." />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` | `string` |  | "Summary" without it. |
| `rows` required | `{ label: string; amount?: number; note?: ReactNode }[]` |  | A negative amount is a discount. `amount` stays out while it is not known, with the reason in `note`. |
| `total` required | `number` |  | Of what is known. While a row has no amount, it says "Total so far". |
| `currency` required | `string` |  | EUR, USD, GBP… |
| `cents` | `boolean` |  | Always two decimals, when a price of the Cart beside it has some. |
| `children` | `ReactNode` |  | Between the lines and the total: a code, an address. |
| `action` | `ReactNode` |  | One primary button, full width. |
| `note` | `ReactNode` |  | Under the button: returns, delivery. |

## PaymentSlot

The place of the payment form of a provider. The library has no field for a card number, on purpose: the form of the provider keeps the numbers away from the app.

- Use it when: The last step of an order. Put the element of the provider inside, and style it with the tokens.
- Not for: Asking for a card number in a TextField.

```tsx
<PaymentSlot note="Paid with the form of the bank. This site never sees the card number.">
  <p className="p-6 text-center text-muted">The form of the provider goes here.</p>
</PaymentSlot>
<PaymentSlot loading />
<PaymentSlot error="The bank did not answer. Nothing was paid." onRetry={() => {}} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `title` | `string` |  | "Payment" without it. |
| `children` | `ReactNode` |  | The element of the provider. |
| `loading` | `boolean` |  | Until the provider says it is ready. |
| `error` | `string` |  | Always say if something was paid. |
| `onRetry` | `() => void` |  |  |
| `note` | `ReactNode` |  | Who handles the payment. It has a lock: before a provider is chosen, say so inside, in `children`. |

## Price

What something costs.

- Use it when: On a product, in a plan, in a list of offers.
- Not for: An amount in a dashboard: use Stat with money().

```tsx
<Price value={40} currency="EUR" />
<Price value={29.5} was={40} currency="EUR" />
<Price value={0} currency="EUR" />
<Price value={12} currency="EUR" per="month" large />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` required | `number` |  |  |
| `was` | `number` |  | The price before. It must be a real one. |
| `currency` required | `string` |  | EUR, USD, GBP… |
| `per` | `ReactNode` |  | month, night, kilo. |
| `from` | `boolean` |  | The lowest of several prices. |
| `large` | `boolean` |  | On the page of the product. |
| `cents` | `boolean` |  | Always two decimals, when another price of the same column has some. |

## ProductGrid

Products side by side: two on a phone, more when there is room.

- Use it when: Around ProductCard: results, a category, the page of a seller.
- Not for: Cards without a price: use CardGrid. A few products on the side of a page: use Carousel.

```tsx
<ProductGrid><ProductCard href="/lamp" name="Desk lamp" src="/room.jpg" price={40} currency="EUR" /><ProductCard href="/print" name="Harbour" src="/harbour.jpg" price={29.5} currency="EUR" /></ProductGrid>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `min` | `number` | `200` | Smallest width of one product, in pixels. A phone always shows two. |
| `loading` | `boolean \| number` |  | Shows eight empty places in the shape of a ProductCard, or as many as you say. |
| `ratio` | `string` | `'4 / 5'` | Of the pictures while it loads. The same as the cards. |
| `children` | `ReactNode` |  |  |

## ProductCard

One product among others: its picture, its name, its price.

- Use it when: Inside ProductGrid, or in a Carousel.
- Not for: A line of a cart: use Cart. Anything without a price: use Card.

```tsx
const [liked, setLiked] = useState(true)
<ProductGrid>
  <ProductCard href="/lamp" name="Desk lamp" note="Good condition, Lyon" src="/room.jpg" price={40} currency="EUR" liked={liked} onLike={() => setLiked(!liked)} />
  <ProductCard href="/print" name="Harbour, print" note="New" src="/harbour.jpg" price={29.5} was={40} currency="EUR" badge="Sale" onLike={() => {}} />
  <ProductCard href="/map" name="Map of the hills" note="Worn edges" src="/hills.jpg" price={18} currency="EUR" sold onLike={() => {}} />
</ProductGrid>
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` required | `string` |  |  |
| `href` required | `string` |  |  |
| `src` | `string` |  | Leave it out when there is no photo yet. |
| `alt` | `string` | `''` | Leave it out when the name says what the picture shows. |
| `price` required | `number` |  |  |
| `was` | `number` |  |  |
| `currency` required | `string` |  | EUR, USD, GBP… |
| `from` | `boolean` |  | The lowest of several prices. |
| `note` | `ReactNode` |  | One line: state, size, place, seller. |
| `badge` | `string` |  | One word on the picture. |
| `alert` | `string` |  | What the user has to do about it, on the picture: "Offer to answer". Takes the place of the badge. |
| `sold` | `boolean` |  | A thing that existed once and is gone. Its price is struck. |
| `soldOut` | `boolean` |  | In a shop, none is left for now: the price stays. |
| `level` | `2 \| 3` | `3` | 2 when the cards come right under the title of the page, without a Section. |
| `liked` | `boolean` |  |  |
| `onLike` | `() => void` |  | Adds the heart. |
| `ratio` | `string` | `'4 / 5'` | The same for every card of a page. 4 / 5 for clothes, prints and plants. 1 / 1 for objects of all shapes. |
| `eager` | `boolean` |  | For the first row of the page. |

## ProductGallery

The pictures of one product: one large, the others below. A finger slides them on a phone. A press opens them full size.

- Use it when: At the top of the page of a product, a flat, a car.
- Not for: Photos without a main one: use Lightbox. Different products: use Carousel.

```tsx
<ProductGallery label="Desk lamp" images={[{ src: '/room.jpg', alt: 'The lamp on a pale desk' }, { src: '/harbour.jpg', alt: 'The view it lights' }, { src: '/hills.jpg', alt: 'The same place in the evening' }]} />
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `label` required | `string` |  | Name of the product. |
| `images` required | `LightboxImage[]` |  | Without any, or when one does not load, a calm block keeps the place. |
| `ratio` | `string` | `'4 / 3'` |  |
| `fit` | `'cover' \| 'contain'` | `'cover'` | contain for a product cut out on a plain background. |

## Types

What goes in the props above. Import them with `import type`.

### CartLine

| Field | Type | What it is |
|---|---|---|
| `id` required | `string` |  |
| `name` required | `string` |  |
| `href` | `string` |  |
| `src` | `string` |  |
| `note` | `ReactNode` | Size, color, seller. |
| `price` required | `number` | For one. |
| `was` | `number` |  |
| `count` required | `number` |  |
| `max` | `number` | What is left in stock. 1 hides the counter, for things that exist once. |
| `problem` | `ReactNode` | The price changed, the last one was sold. |
