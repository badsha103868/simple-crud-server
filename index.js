const express = require('express');

const cors = require('cors');

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express()

const port = 3000;

// middlewere

app.use(cors())
app.use(express.json())



const uri = "mongodb+srv://sampleDBuser:password dibo @portfolio-cluster1.ea8n2bl.mongodb.net/?appName=portfolio-cluster1";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// async await function run
async function run() {
  try{
    await client.connect();


  //  mongo db te userDb create
  const usersDB = client.db('usersDB');
  const usersCollection = usersDB.collection('users')
  

  // get users 
  app.get('/users', async(req, res)=>{
    const cursor = usersCollection.find()
    const result = await cursor.toArray();
     res.send(result);
  })

    //  add database related apis here
    app.post('/users', async (req, res)=>{
          console.log('hitting the users post api')
          const newUser = req.body;
          console.log('user info', newUser)
          const result = await usersCollection.insertOne(newUser)
          res.send(result)
    })

    // put patch

    app.patch('/users/:id', async (req, res)=>{
      const id = req.params.id
      const updatedUser = req.body;
      console.log('to updated', id, updatedUser)
      const query = { _id: new ObjectId(id)}

      const update = {
        $set:{
          name: updatedUser.name,
          email: updatedUser.email
        }
      }
      const options = {}
      const result = await usersCollection.updateOne(query, update, options)
      res.send(result)
    })

    // find one
   app.get('/users/:id', async (req, res)=>{
      const id = req.params.id;
      console.log('need user with id', id);
      const query = { _id: new ObjectId(id)}
      const result = await usersCollection.findOne(query)
      res.send(result)
   })

    // delete
    app.delete('/users/:id',async (req, res)=>{
      // console.log(req.params.id);
      // console.log('delete a user from database')
      const id = req.params.id;
      const query = { _id: new ObjectId(id)}
      const result = await usersCollection.deleteOne(query);
      res.send(result)
    })
      

    await client.db('admin').command({ ping: 1 });
     console.log("Pinged your deployment. You successfully connected to MongoDB!");
  }
   finally{
        // Ensures that the client will close when you finish/error
    // await client.close();
   }  
}
run().catch(console.dir)

app.get('/', (req, res)=>{
  res.send('Simple crud server is running ')
})

app.listen(port, ()=>{
  console.log(`Simple crud server is running on port ${port}`)

})