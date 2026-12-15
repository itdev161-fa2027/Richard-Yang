# Richard_Yang

## Final Project Enhancement

### Enhancements Implemented

- Post Categories and Filtering
- Search Functionality

### Video Demonstration

https://drive.google.com/file/d/1NAKGvJMybIyqHMe6ZLaV1vINcmoisgS1/view?usp=drive_link

### Features Added

- Users can select a category when creating & editing a post.
- Each post displays its category on the home page.
- The individual post detail page displays the post category.
- Users can filter posts by category.
- Users can search posts by title and content.
- Users can combine category filtering with the search feature.
- Users can select "All Categories" to display posts from every category.
- Posts created before the category enhancement can still be displayed as "Uncategorized."

### Technical Implementation

- **server.js**
  - Updated the GET `/api/posts` route to support category filtering.
  - Updated the GET `/api/posts/search` route to support category filtering alongside title and body searches.
  - Added category validation to the POST and PUT post routes.

- **Post.js**
  - Added a category field to the Mongoose Post schema.
  - Used Mongoose's `enum` validation to restrict categories to predefined values.

- **PostForm.jsx**
  - Added a controlled category dropdown.
  - Added validation to require a category when creating or editing a post.

- **PostCard.jsx & PostDetail.jsx**
  - Added a category label to each post card.

- ****
  - Added category information to the individual post detail page.

- **Home.jsx**
  - Added a category filter dropdown.
  - Updated the post-fetching logic to support category filtering and searching simultaneously.
  - Added Search Bar and compatible with Category filter

- **CreatePost.jsx && EditPost.jsx**
  - Updated the form submission handler to send the selected category to the backend.


- **api.js**
  - Updated API functions to send category information when creating and editing posts.
  - Added category query parameters to post retrieval and search requests.

- **Libraries and technologies used:**
  - React
  - Express.js
  - Node.js
  - MongoDB
  - Mongoose
  - Axios

- **Main challenges and solutions:**
  - Integrating category filtering with the existing search functionality. Passing both search terms and category values through API query parameters.
  - Ensuring categories are consistent between the frontend and backend. Solved by using predefined category values.
  - Maintaining compatibility with older posts that do not have a category. Solved by displaying "Uncategorized".
  - Updating the create and edit forms to submit category information. Solved by passing the category through the form submission handlers and API functions.

### New Dependencies

- No new dependencies were required

### Setup Instructions
1. Install the back-end dependencies in the project root: `npm install`
2. Install the front-end dependencies: `cd client`, then `npm install`
3. Create a `.env` file in the project root with `MONGO_URI`, `JWT_SECRET`, and [any variables your enhancements add]
4. Start the back end in the project root: `npm run server`
5. Start the front end in a second terminal: `cd client`, then `npm run dev`