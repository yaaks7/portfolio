# Prices

What a product costs, and how to stop paying. The parts are `Plans` and `PlanTable` in `@/ds/site`. Start from `pricing.tsx`. The rest of the site follows [site](site.md).

## What the page says, in this order

1. **The title says the price, or what is free.** "One harbour is free". Never "Simple pricing", "Choose your plan" or a question. The sentence under it gives the other figure.
2. **Monthly or yearly**, when there are two amounts, and beside it `terms`: the taxes and how to stop. They come before any button.
3. **The plans**, the cheapest first.
4. **What differs**, when plans differ by more than five lines, or when the user asks for it.
5. **The questions people ask before they pay**, three to six: what happens when I stop, do I need a card, can I change. The answer starts with yes, no, or the fact.
6. **How to ask something else**: an address, with when an answer comes, if the user said it.

No effect on this page, and no picture. In the page of a product, the plans are one section: `Plans level={3}`, with a link to the full page in `terms`.

## Which layout

| You sell | Use |
|---|---|
| Something free | No page of prices. "Free" stands beside the button of the first screen, with what pays for it if people may wonder |
| One price | `Plans` with one plan: the price on the left, what it brings on the right. No `PlanTable` |
| Two to four plans | `Plans`, then `PlanTable` if needed |
| Five or more | Group them: people and companies are two pages, or two `Tabs`. Tell the user that five is a lot |
| What people use, such as calls or gigabytes | One plan with `per`, "for 1,000 calls", then in a `Section` a `DataTable` with three real examples: "A site with 2,000 visits a day: €4 a month" |
| A thing people buy once | `price` with `per="once"`. In a shop: [shop](shop.md) |
| Work done by a person | No plans with three names. A `List` of what they do, with "from" and an amount, or "On request" |

## A plan

- `name`: what it is, in the words of the product. "Every harbour", not "Pro". Keep the names the user already has.
- `who`: the situation in which this plan is the right one. Two plans with the same `who` are one plan.
- `price`: the amount people really pay. A yearly price is written by year, €24, never "€2 a month, billed yearly". `Plans` adds the total over twelve months, and what the year saves.
- With two amounts, the page opens on the month. `start="year"` only when the user asks.
- For a price by person: `per="per person"`, and the total for a team of a real size in the first question.
- No address yet where people open an account: the button writes to the address the user gave, "Ask for Every harbour", and you say it is missing.
- `price="quote"` when people have to ask. `note` says what it depends on.
- `adds`: two to five lines. From the second plan on, only what the one before does not have: "Everything in One harbour, and:" is written alone. When a plan does not contain the one before, `above=""`.
- `main` goes to the plan that most people who read this page need. Its button is the only primary one. When you cannot tell, nobody has it, and no button is primary. A plan alone has it when its button is the one the whole page leads to.
- The button says what happens: "Choose a harbour", "Write to us". Not "Get started" three times.

**Never:** "Most popular" or "Best value" without a figure from the user. A price crossed out that was never asked. A countdown. "Only €0.07 a day". A plan that exists to make another one look cheap. What a plan does not have, written in red. A small star that leads to a condition: write the condition.

**Not said by the user:** taxes, how to stop, a refund, a trial. Do not invent them. Leave the line out, and put it first in the list of what you need. A page of prices without its taxes and its way to stop is not ready to go online: say so.

## People who already pay

- `current` marks their plan. Its button leads to where they manage it, and where they stop: never hidden.
- Nobody is `main`, no button is primary. The button of a smaller plan says "Go back to this plan".
- A change of price for them says the date and what they pay until then, in their account and by mail, not on this page.

## The table

- Three to five groups of two to six lines. A group has a name from the product: "Forecast", "Your log".
- A value is a figure or a word when there is one: "7 days", "3". `true` and `false` are for what a plan has or not.
- No line where every plan has the same value, except one that people worry about, such as taking their data with them.
- `about` explains a word that is not in `adds`. One sentence.
- The names stay in view when people scroll. On a phone, people choose a plan and read its column. With two plans, both stay.
- `start` is the place of the `main` plan, or of the one they have.

## Several currencies, several languages

- One currency for each address: `/price` in euros, `/us/price` in dollars. No menu to change it, unless the user sells in more than three. The amount is set for each country, not converted.
- `terms` changes with the country: "VAT included" in Europe for people, "without VAT" for companies, "plus tax" in the United States. The user says which.
- `currency` is the code, "EUR". The language writes it: €24 or 24 €. In a sentence, write it as the language does.

## Where the price stands

One file holds the amounts. The page of prices, the page of the product and the payment read them there. When the payment service holds them, leave `price` out while it loads: its place is kept. When it does not answer, show the amounts of the last build.
