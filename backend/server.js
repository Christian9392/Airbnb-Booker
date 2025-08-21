
// Backend uses port 3001 (localhost:3001)
const PORT = 3001;

const express = require('express');
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser');
const app = express();

// For port 3000 and 3001 communication 
const cors = require('cors');
app.use(cors());

// Database link
const uri = "mongodb+srv://s4005338:TrashBoat12@dba-cluster.q3hpo1f.mongodb.net/";
const client = new MongoClient(uri);

// Parse JSON bodies (as sent by API clients)
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

async function connectToDatabase() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Failed to connect to MongoDB', error);
  }
}

const db = client.db("sample_airbnb");
connectToDatabase();
const listingsAndReviews = db.collection('listingsAndReviews');

// Find all possible property types
app.get('/api/property-types', async (req, res, next) => {
    try {
        const propertyTypes = await listingsAndReviews.aggregate([ { "$group": { "_id": "$property_type" } }, {"$sort": {"_id": 1 }}]).toArray();
        // console.log(propertyTypes)
        res.json(propertyTypes);
    } catch (error) {
        console.error('Failed to fetch property types', error);
        next(error)
    }
});
 
// Find all possible number of bedrooms
app.get('/api/bedrooms', async (req, res, next) => {
  try {
    const numberOfBedrooms = await listingsAndReviews.aggregate([{"$match" : {"bedrooms" : {"$ne": null}}}, { "$group": {"_id": "$bedrooms" } }, {"$sort": { "_id": 1 } } ]).toArray();
    res.json(numberOfBedrooms);
  } catch (error) {
    console.error('Failed to bedrooms', error);
    next(error)
  }
})

// Find filters based on user form request
app.post('/api/filters', async (req, res, next) => {
  try {
    let {location, property, bedrooms} = req.body;
    const query = {};

    if (location) {
      query["address.market"] = location;
    }

    if (bedrooms) {
      query.bedrooms = parseInt(bedrooms);
    }

    if (property) {
      query.property_type = property;
    }

    const listings = await listingsAndReviews.find(query).toArray();
    res.json(listings);

  } catch (error) {
    console.error("Error finding data from filters", error)
    next(error)
  }
})

// Find 20 random listings
app.get('/api/random-listings', async (req, res, next) => {
  try {
    const listings = await listingsAndReviews.aggregate([
      { $sample: { size: 20 } }, { $project: { _id: 1, name: 1, summary: 1, price: 1, review_scores: 1}}]).toArray();

    res.json(listings);
  } catch (error) {
    console.error('Error fetching random listings:', error);
    next(error);
  }
});

// Create booking
app.post('/api/create-booking', async (req, res, next) => {
  try {
    // const {location, property, bedrooms} = req.body;
    const {startDate, endDate, name, emailAddress, daytimePhoneNumber, mobileNumber, postalAddress, homeAddress, id} = req.body;
    
    if (!startDate || !endDate  || !name || !emailAddress || !daytimePhoneNumber || !mobileNumber || !postalAddress || !homeAddress || !id) {
      res.status(400).json({ error: 'Please provide all information' });
      return;
    }
    
    // Using the schema from A2, we can split the data into 2 collections:
    // customers collection --> startDate, endDate
    // bookings collection --> name, emailAddress, daytimePhoneNumber, mobileNumber, postalAddress, homeAddress 

    const customer = await db.collection('customers').insertOne({name: name, emailAddress: emailAddress, daytimePhoneNumber: daytimePhoneNumber, 
      mobileNumber: mobileNumber, postalAddress: postalAddress, homeAddress: homeAddress});

    const booking = await db.collection('bookings').insertOne({startDate: startDate, endDate: endDate, customerId: customer.insertedId, listingId: id});
    
    console.log(booking)

  } catch (error) {
    console.error("Error finding data from filters", error)
    next(error)
  }
})

// Error handlers
app.use((req, res, next) => {
  res.status(404).send('Not found');
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Internal server error');
});


app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
