const { get } = require('mongoose');
var Category = require('../models/category');

const getAllCategories = async function(req, res, next) {
    try{
    let data = await Category.find();
    let categories = data.map(item => {
      return {
        id: item._id,
        name: item.name
      }
    });
    // lấy danh sách danh mục từ mongodb
    res.json(categories);
  }catch(err){
    res.status(500).json({message: err.message});
  }
  };

  const getCategoryById =  async function(req, res, next) {
    try{
   let id = req.params.id;
    let item = await Category.findById(id); //{}
    // let items = await Category.find({_id:id});
    if (!item){
      return res.status(404).json({message: 'Category not found'});
    }
    res.json( {
      id: item._id,
      name: item.name
    });
  }catch(err){
    res.status(500).json({message: err.message});
  }
  };
  const createCategory = async function(req, res, next) {
    try{
      let {name} = req.body;
      let newCategory = new Category({
        name: name
      }); 
      await newCategory.save();//luu dtb
      if(!newCategory){
        return res.status(501).json({message: 'Cannot create category'});
      }
      res.status(201).json({ //201 them, 501 ko the tao, 203 delete thanh cong
        id: newCategory._id,
        name: newCategory.name
      });
    }catch(err){
      res.status(500).json({message: err.message});
    }
  }
  const updateCategory = async function(req, res, next) {
    try {
      let id = req.params.id;
      let {name} = req.body;
      let category = await Category.findById(id);
      if (!category) {
        return res.status(404).json({message: 'Category not found'});
      }
      category.name = name;
      await category.save();
      res.status(202).json({
        id: category._id,
        name: category.name
      });
    } catch (err) {
      res.status(500).json({message: err.message});
    }
  }
  const updateCategoryStatus = async function(req, res, next) {
    try {
      let id = req.params.id;
      let status = req.params.status;
      let category = await Category.findById(id);
      if (!category) {
        return res.status(404).json({message: 'Category not found'});
      }
      category.status = status == 1 ? true : false;
      await category.save();
      res.status(202).json({
        id: category._id,
        name: category.name,
        status: category.status
      });
    } catch (err) {
      res.status(500).json({message: err.message});
    }
  }
  const deleteCategory = async function(req, res, next) {
    try {
      let id = req.params.id;
      let category = await Category.findById(id);
      if (!category) {
        return res.status(404).json({message: 'Category not found'});
      }
      await Category.deleteOne({_id: id});
      res.status(203).json({message: 'Category deleted successfully'});
    } catch (err) {
      res.status(500).json({message: err.message});
    }
  }
  module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    updateCategoryStatus,
    deleteCategory
  }