const Movie = require('../models/movie');
const fs = require('fs');
const path = require('path');

const displaymoviecontroller = async (req, res) => {
    const movies = await Movie.find();
    res.render('index', { movies });
};

const addmoviecontroller = async (req, res) => {
    const movie = new Movie({
        title: req.body.title,
        genre: req.body.genre,
        releaseYear: req.body.releaseYear,
        poster: '/uploads/' + req.file.filename
    });

    await movie.save();
    res.redirect('/');
};

const deletemoviecontroller = async (req, res) => {
    const movie = await Movie.findById(req.params.id);

    if (movie && movie.poster) {
        const posterPath = path.join(
            __dirname,
            '../public',
            movie.poster.replace('/', '')
        );

        if (fs.existsSync(posterPath)) {
            fs.unlinkSync(posterPath);
        }
    }

    await Movie.findByIdAndDelete(req.params.id);

    res.redirect('/');
};


const updatemoviecontroller = async (req, res) => {
    const movie = await Movie.findById(req.params.id);

    const updateData = {
        title: req.body.title,
        genre: req.body.genre,
        releaseYear: req.body.releaseYear
    };

    if (req.file) {
        const oldPosterPath = path.join(
            __dirname,
            '../public',
            movie.poster.replace('/', '')
        );

        if (fs.existsSync(oldPosterPath)) {
            fs.unlinkSync(oldPosterPath);
        }

        updateData.poster = '/uploads/' + req.file.filename;
    }

    await Movie.findByIdAndUpdate(req.params.id, updateData);

    res.redirect('/');
};

const editmoviecontroller = async (req, res) => {
    const { id } = req.params;
    const movies = await Movie.findById(id);

    res.render('edit', { movies });
};


module.exports = {
    displaymoviecontroller,
    addmoviecontroller,
    deletemoviecontroller,
    updatemoviecontroller,
    editmoviecontroller
};