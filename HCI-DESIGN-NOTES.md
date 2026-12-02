# Magical Garden Fun Zone: HCI Design Notes

## 1. The brief
Design a children's fun zone website that **sells products** and **delivers services** to children aged **8 to 12**.

## 2. Our design decisions
| Decision | Our choice | Why |
|---|---|---|
| Business name | Magical Garden Fun Zone | Easy to say and spell. Nature theme suits all children. |
| Audience | Boys and girls, 8 to 12 | A neutral theme (plants, bees, butterflies) avoids gender stereotypes. |
| Kind of fun | Garden games, craft and garden products, workshops, parties | Hands-on, creative and social. Matches how 8 to 12 year olds like to learn. |
| Products | Seed kit, stickers, butterfly craft box, bee plush, journal, watering can | Low price, collectable, linked to the garden theme. |
| Services (Fun Days) | Garden Workshop, Craft Club, Holiday Fun Day, Birthday Party | Real services children can enjoy with friends. |
| Money | Prices in KES. No payment on the site. | Children cannot pay alone, so a grown-up approves and pays. |

## 3. Characteristics of children aged 8 to 12 and how the design answers them
| Child characteristic | Design response | Where |
|---|---|---|
| Reading is good but still developing | Short sentences, one short instruction per screen, simple words | All screens |
| Like colour, characters and rewards | Bright garden scene, emoji icons, "Added!" and "Great job!" messages | Shop, basket, games |
| Fine motor control still improving | Large tap targets (48px or more, buttons 56px), wide spacing | `.btn`, `.add-btn`, `.small-btn` |
| Short attention span | Small steps, one task per screen, no timers, no time pressure | Games, basket |
| Learn by exploring and trying | Every action can be undone or backed out. Mistakes never lock the child out. | Undo, Go back |
| Curious and social | Birthday parties, craft club, holiday days with friends | Fun Days |
| Cannot make purchases alone | Grown-up check before any basket is approved. No personal data is collected. | Basket |
| Mixed abilities and devices | Works on phone and desktop. Reduced motion supported. Keyboard friendly. | CSS, JS |

## 4. HCI principles applied
| HCI principle | Feature | File |
|---|---|---|
| **Visibility of system status** (Nielsen 1) | Basket count in the menu. "Added Buzzy Bee Plush!" message. "X of 3 garden tasks complete". Active page underlined in the menu. | `funzone.js`, `script.js` |
| **Match between system and real world** (Nielsen 2) | Real shop words: Shop, Basket. Garden theme. Friendly language: "Fun Days". | `index.html` |
| **User control and freedom** (Nielsen 3) | Undo remove. Go back from the grown-up check. Back to garden on every screen. | `funzone.js` |
| **Consistency and standards** (Nielsen 4) | Same menu on every screen. Shop and Fun Days use the same card layout. All buttons share the `btn` class. | `style.css` |
| **Error prevention** (Nielsen 5) | Grown-up check stops a child placing an order alone. Remove needs a clear button and offers Undo. | `funzone.js` |
| **Recognition rather than recall** (Nielsen 6) | Icon plus word on every menu button and product. The basket always shows what was picked. | `index.html` |
| **Flexibility and efficiency** (Nielsen 7) | Menu reachable from anywhere. Enter key works in the grown-up check. Quantity buttons (+ and −). | `funzone.js` |
| **Aesthetic and minimalist design** (Nielsen 8) | One purpose per screen. Short descriptions (about 5 words). | All screens |
| **Help users recover from errors** (Nielsen 9) | Wrong answer gives "Not quite. Try again, or tap Go back." No red-only error. | `funzone.js` |
| **Help and documentation** (Nielsen 10) | Help screen: "How do I play?", "How do I buy something?", "For grown-ups". | `index.html` |
| **Fitts's Law** | Large buttons, full-width Add buttons, widely spaced. | `style.css` |
| **Hick's Law** | Only 5 menu items. 6 products and 4 services, in two separate screens. | `index.html` |
| **Miller's Law (chunking)** | Basket flow in three small steps: check, ask a grown-up, done. | `funzone.js` |
| **Feedback and reward** | Celebration messages, animated garden, order code. | `funzone.js` |
| **Accessibility (WCAG)** | Real `button` elements. `aria-live` messages. `aria-label` on +, − and Remove. Visible focus ring. Focus moves to the new page heading. Colour is never the only signal. `prefers-reduced-motion` respected. | all files |
| **Privacy and safety for children** | No names, photos or personal data collected. No payment. No external links. Grown-up approves. | `funzone.js`, Help |

## 5. How to test it (usability checklist)
1. Tap **Shop**, add two items. The basket number goes up.
2. Open **Basket**. Use + and −. Tap **Remove**, then **Undo remove**.
3. Tap **Ask a grown-up to approve**. Give a wrong answer: a kind message appears. Give the right answer: an order code appears.
4. Tap **Done!** The basket is empty and you are back in the garden.
5. Try with the keyboard only (Tab, Enter). Try on a phone-sized window.
6. Finish all 3 garden games. The garden fills with colour.

## 6. Next steps (progressive assignment)
- Test with 3 to 5 children aged 8 to 12 and a parent. Record time on task and errors.
- Add a colour-contrast check and a larger-text option.
- Add a "My favourites" list (recognition, personalization).
- Add a sound on/off button for feedback sounds.
