\# Expense Tracker (React Native)



A simple mobile expense tracker built with React Native and Expo for Module 03 of the Codomax internship.



\## Features



\- Add expenses with a name, an amount and a category (Food, Travel, Bills, Other)

\- Delete expenses

\- Filter the list by category

\- Total is calculated automatically for the selected filter

\- Data is saved on the phone with AsyncStorage, so it is still there after closing the app

\- Input validation: name and amount greater than 0 are required



\## Data model



Each expense is an object with `id`, `title`, `amount`, `category` and `date`. The list is stored as JSON under one storage key.



\## Screenshots



!\[Empty list](screenshots/01-empty.jpeg)



!\[Expenses added](screenshots/02-expenses.jpeg)



!\[Category filter](screenshots/03-filter.jpeg)



!\[Validation error](screenshots/04-error.jpeg)



\## Run locally



1\. Install Node.js

2\. Run `npm install`

3\. Run `npx expo start`

4\. Scan the QR code with the Expo Go app



\## Built by



Rohan Balu Khilare

