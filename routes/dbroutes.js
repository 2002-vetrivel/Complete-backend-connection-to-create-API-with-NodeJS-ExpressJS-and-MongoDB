const express = require('express');
const router = express.Router();

const dbSchema = require('../schema/dbschema');


router.get('/', async (request, response) => 
{
    try 
    {
        const data = await dbSchema.find();
        response.json(data);
    }
    catch(error)
    {
        response.status(500).response.json({message : `Can't able to get the data `});
    };
});

router.post('/', async (request, response) => 
{
    try 
    {
        const newData = new dbSchema({
            residence_type : request.body.residence_type,
            status : request.body.status
        });

        const post_data = await newData.save();
        response.status(201).json({
            message : "Successfully added the data!",
            data : post_data
        });
    }
    catch(error)
    {
        response.status(500).json({message : 'Internal Server error!', error});
    }
});


router.put('/:id', async (request, response) => 
{
    try 
    {
        const updatedData = await dbShema.findByIdAndUpdate(
            request.params.id,
            request.body,
            {new : true}
        );

        if(!updatedData)
        {
             response.status(404).json({message : `Data not found!`});
        }
        response.status(201).json(updatedData);
    }
    catch(error)
    {
        response.status(500).json({message : 'Internal Server error!'});
    }
});

router.delete('/:id', async (request, response) => 
{
    try 
    {
        const deleted_data = await dbSchema.findByIdAndDelete(request.params.id);

        response.status(201).json(deleted_data);
        reponse.status(404).json({messgee : 'Data not Found!'});
    }
    catch(error)
    {
        response.status(500).json({message : `Internal Server error!`});
    }
});

module.exports = router;