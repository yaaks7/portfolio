# Something people buy

A shop, second hand things, a service with a price. The parts are in `@/ds/shop`. The checkout starts from `step-form.tsx`. For the rest there is no file in `patterns`: build it from this page.

## The frame

- A shop people visit from outside: `SiteShell`, with the cart in `actions`, a small `ButtonLink` that says "Cart, 2", and terms, returns and contact in `links`. A shop with one page of products has no `items`: its name leads there. Terms, returns and contact are each a `PageHeader` and a few `Section`: write only what the user gave, and say what is missing. It has no `dock`: on a phone the main button stays in the page, in the order given below. An app where people sell and buy often, with an account: `AppShell`, with the cart as a page and its `count`.
- The checkout keeps the same shell. In an `AppShell`, `current` is the cart until the order is placed, then nothing. Once it is placed, `goTo(address, { replace: true })`, so that "back" does not open an empty checkout.
- The pages of the owner are another app, behind a sign in: an `AppShell` with its own `items` and `home`, `items={[]}` when there is one page, and `width="reading"` for lists. Without a server, give them their address and tell the user that nothing protects them.

## The screens

- **The products.** `PageHeader`, `FilterBar`, `ProductGrid`. Three rows at most of filters, sort and count above the pictures on a phone. `PageHeader` stays in its normal size: the products are the subject. `SearchField` from about twenty products. The text of `PageHeader` is one fact people need before they choose, such as when things leave, or nothing. The grid has `min={200}`, and `min={260}` when the whole shop has fewer than ten products: a filter does not change the size of the cards. `ProductCard level={2}` when no title stands between the one of the page and the grid.
- **Filters.** A `Select` for each, up to three, even with three answers, with "All kinds" first. It shows its own value, so it has `hideLabel`, and `filters` is left out. A filter by color keeps what comes in this color, and the card opens it in this color. While the products load the filters show, without a count. In an empty shop, or after a failure, they do not. The crosses of `filters` are for a `Menu` or a `Drawer`, which hide what was chosen.
- **One product.** `Breadcrumbs` back to the products, `PageHeader`, with `Stars` in `meta` as a link to the reviews, `#reviews`. Then `Columns`: `ProductGallery`, and in `side`, in this order: `Price large`, `OptionPicker`, the main button, what is left, two or three sentences, `KeyValue`, who sells it when it is not the shop. One single size is a line of `KeyValue`, not a picker. In a `SiteShell`, once the product is in the cart, a `ButtonLink full` "Go to the cart" comes under the main button: on a phone, the bar is out of sight. After `Columns`, not in it, so that a phone shows the price first: `Section title="How it is made"`, then the reviews. On a phone, in an `AppShell`, the main button goes in `dock`.
- **Reviews.** `Section id="reviews" title="Reviews"` with the average in `action`, a `Stars`, and `Comments hideLabel` inside. On a computer the section has `className="max-w-measure"`. The shop answers in `replies`, with `badge`. The note of each review is a `Stars` at the start of its `text`. Without a review, no star anywhere, and `empty` says "No review yet".
- **The cart.** `PageHeader`, then `Columns` with `Cart` and `OrderSummary` in `side`. When one price has cents, `OrderSummary cents` too. The row "Delivery" has no `amount` until it is known, and says when it will be. While it loads, a `List loading`. On a phone, in an `AppShell`, the button is in `dock`, and no longer in `action`.
- **The checkout.** `step-form.tsx`: delivery, payment. In the last step, in this order: a `KeyValue` with the name and the address, `OrderSummary` without `action`, then the payment. This is the last check of the pattern: no third step. The way out of the first step is a `Link` "Back to the cart". Then the page of the order, with what happens next. The `PaymentSlot` is empty until the user chooses a provider: say so inside it, not in `note`. The button then says "Place the order", not "Pay".
- **The orders of the owner.** `list-detail.tsx` from about ten orders a week. Below, one page: a `List` "To send", oldest first, then a `List` "Almost out of stock", each line opening a `Drawer`. One line of stock is one color and one size, with a `NumberField` and "Save the stock" in its drawer. "Almost out" is below three, for the owner as for the buyer.

## The rules

- The first option in stock is chosen in advance, a color above all. A size of clothes or shoes is never chosen in advance: it would be sent wrong. What people chose stays in the address, `?color=moss`, so that a reload and a shared link keep it.
- When the size is not made or is sold out in the new color, `value={null}`, and the price says `from` if the sizes that are left have several prices. When one size is left, choose it. The main button stays pressed for people: it says "Choose a size", puts `error` on the `OptionPicker` and moves the focus there. Put the pickers in a `Form` with a `name`: `errors` does both.
- The real color of a product is a hex value, in `src/data.ts`. End the line with `// ds-ok, color of the product`, or the check script points at it. It is the only raw color of a shop.
- Several prices: `from` with the lowest one in stock. No "up to".
- `soldOut` for a product that comes back: its price stays. `sold` for a thing that existed once. A product that is out stays in the grid, last, and its button says "Tell me when it is back", or is disabled with the reason as its label.
- When all that is in stock is already in the cart, the main button is disabled and says so: "All 2 are in your cart". `max` of a line is what is in stock, and its `note` says "Last one".
- "2 left", in `text-muted` under the button, when it is true and below three. Never a countdown.
- After "Add to the cart": the count in the bar changes and the button says "Added" for two seconds, then "Add another". No `notify`: it would cover the main button of the next page. A line that is removed from the cart has one, with "Undo".
- `alert` for the buyer: a price that changed, something that is gone from the cart. It is out of the total, and the button waits until it is removed, with the reason in `note`. For the owner: an order that is late, "None left". Little stock is plain text.
- A cart is kept in `localStorage` without a server: people come back to it. The rest of the sample goes away with a reload.
- Amounts: `Price`, or `useMoney('GBP')` in a sentence. Both drop the zeros of a whole amount. In a column where one price has cents, all have them: `Cart` and `OrderSummary` do it. Elsewhere, `hasCents([12, 4.5])` says it, for `Price cents` and for `useMoney('GBP', cents)`.
- A date to come: "By Friday" up to six days ahead, then "By 19 Jan". Today is "Today".
- Words follow the `locale`: "Colour" in `en-GB`. The names of props do not change.
- While a product loads: `Picture loading` with the ratio of the gallery, and `Skeleton` in `side`.
- "Undo" for something a server did sends the contrary request. If it fails, the same message says it, with `tone="alert"` and the same `id`.
- No photo yet: leave `src` out. The place stays, calm. Never a picture of something else.
