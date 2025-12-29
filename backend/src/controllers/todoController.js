//todoSchema :-

import todoSchema from "../models/todoSchema.js"

export const createTodo = async (req, res) => {
    try {
        const { title } = req.body

        const existing = await todoSchema.findOne({
            title: title
        })

        if (existing) {
            return res.status(400).json({
                success: false,
                message: "Todo already exist"
            })
        }

        const data = await todoSchema.create({
            title
        })

        return res.status(201).json({
            success: true,
            message: "Todo Created",
            data
        })

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Todo Not Created"
        })
    }
}


//to show all todos:-
export const getAllTodo = async (req, res) => {
    try {
        const data = await todoSchema.find({})

        return res.status(200).json({
            success: true,
            message: "Todo fetched successfully",
            data
        })

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Todo not fetched"
        })
    }
}


// delete todo:-
export const deleteTodo = async (req, res) => {
    try {
        const todoId = req.params.id
        const data = await todoSchema.findByIdAndDelete({
            _id: todoId
        })

        if (data) {
            return res.status(200).json({
                success: true,
                message: "Todo deleted successfully",
                data
            })
        }
        else {
            return res.status(404).json({
                success: false,
                message: "Todo not found",
                data
            })
        }

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Todo not deleted"
        })
    }
}


//get one todo:-
export const getbyId = async(req, res) => {
    try {
        const todoId = req.params.id
        const data = await todoSchema.findById({
            _id: todoId
        })

        return res.status(200).json({
            success: true,
            message: "Todo fetched successfully",
            data
        })

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Todo not fetched"
        })
    }
}


//update todo:-
export const todoUpdate = async(req, res) => {
    try {
        const {title} = req.body
        const todoId = req.params.id        
        const data = await todoSchema.findById({
            _id: todoId
        })
        if(!data){
            return res.status(404).json({
                success: false,
                message: "Todo not found",
            })
        }

        const existing = await todoSchema.findOne({
            title: title
        })

        if(existing) {
            return res.status(202).json({
                success: true,
                message: "Todo already exists",
            })
        }

        data.title = title
        await data.save()

        return res.status(200).json({
            success: true,
            message: "Todo Updated successfully",
            data
        })

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Todo not found"
        })
    }
}