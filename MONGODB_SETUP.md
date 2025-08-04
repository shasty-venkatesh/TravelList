# MongoDB Setup for Travel Checklist

## MongoDB Connection

The MongoDB connection is configured directly in the code. To set up your MongoDB connection:

1. **Edit the connection string** in `src/lib/mongodb.js`
2. Replace the `MONGODB_URI` value with your actual MongoDB connection string

## Environment Variables (for NextAuth only)

Create a `.env.local` file in the root of your project with the following variables:

```env
# NextAuth Configuration
NEXTAUTH_SECRET=your-nextauth-secret-here
NEXTAUTH_URL=http://localhost:3000

# GitHub OAuth (for NextAuth)
GITHUB_ID=your-github-client-id
GITHUB_SECRET=your-github-client-secret
```

## MongoDB Setup Options

### Option 1: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/travellist`

### Option 2: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string from the cluster
4. Replace `username`, `password`, and `cluster` with your actual values

## Database Schema

The application will automatically create the following collection:

**Collection: `checklists`**

```javascript
{
  _id: ObjectId,
  username: String,        // GitHub username
  email: String,          // GitHub email
  checklistData: {
    documents: [String],   // Array of selected document items
    travelAids: [String],  // Array of selected travel aid items
    appliances: [String],  // Array of selected appliance items
    clothes: [String],     // Array of selected clothing items
    toiletries: [String],  // Array of selected toiletry items
    health: [String]       // Array of selected health items
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Features

- ✅ Save checklist data per user
- ✅ Load existing checklist data on login
- ✅ Update checklist data (overwrites previous data)
- ✅ Username and email tracking
- ✅ Timestamps for creation and updates
- ✅ Automatic database connection management

## API Endpoints

- `POST /api/checklist` - Save checklist data
- `GET /api/checklist?username=xxx&email=xxx` - Retrieve checklist data 