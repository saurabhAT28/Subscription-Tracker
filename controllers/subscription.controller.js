import subscriptionModel from "../models/subscriptionModel.js"

export const createSubscription=async(req,res,next)=>{
    try {
        const subscription = await subscriptionModel.create({
            ...req.body,
            user: req.user._id,
          });

        res.status(201).json({
            success:true,
            data: subscription
        })

    } catch (e) {
        next(e);
    }
}

export const getUserSubscriptions = async (req, res, next) => {
    try {
      // Check if the user is the same as the one in the token
      if(req.user.id !== req.params.id) {
        const error = new Error('You are not the owner of this account');
        error.status = 401;
        throw error;
      }
  
      const subscriptions = await subscriptionModel.find({ user: req.params.id });
  
      res.status(200).json({ success: true, data: subscriptions });
    } catch (e) {
      next(e);
    }
  }

/*

{
    "name":"Jio Hotstar",
    "price":79,
    "currency":"INR",
    "frequency":"monthly",
    "category": "entertainment",
    "paymentMethod": "Credit Card",
    "startDate": "2024-02-01T00:00:00.000Z"
    
}

*/