1. How did you dynamically create and append new elements to the DOM?

I used document.createElement() to make new list items and appendChild() to put them in the cart. This made the items show up when I added them.



2. What steps did you take to ensure accurate updates to the total price?

I kept a total price in a variable and updated it every time I added or removed a product. Then I changed the number on the page so it matched.



3. How did you handle invalid input for product name or price?

I checked if the name was empty or if the price was wrong. If it was, I showed an alert and didn’t add the item.



4. What challenges did you face when implementing the remove functionality?

At first, removing items didn’t update the total correctly. I fixed it by saving the price for each item and subtracting it when I clicked remove.