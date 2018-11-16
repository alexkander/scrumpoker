'use strict';

const path                  = require('path');
const del                   = require('del');
const glob                  = require('glob');
const runSequence           = require('run-sequence');
const browserSync           = require('browser-sync').create();
const wiredep               = require('wiredep').stream;
const gulp                  = require('gulp');
const gsass                 = require('gulp-sass');
const grev                  = require('gulp-rev');
const gutil                 = require('gulp-util');
const gsize                 = require('gulp-size');
const gmerge                = require('gulp-merge');
const guseref               = require('gulp-useref');
const gfilter               = require('gulp-filter');
const ginject               = require('gulp-inject');
const gconcat               = require('gulp-concat');
const gwebpack              = require('gulp-webpack');
const ghtmlmin              = require('gulp-htmlmin');
const grevReplace           = require('gulp-rev-replace');
const gsourcemaps           = require('gulp-sourcemaps');
const gautoprefixer         = require('gulp-autoprefixer');
const gsassVariables        = require('gulp-sass-variables');
const gangularTemplatecache = require('gulp-angular-templatecache');

function errorHandler(title) {
  return (err) => {
    gutil.log(gutil.colors.red('[' + title + ']'), err.toString());
    if(this) this.emit('end');
  }
};

// ---------------------------------------------------------------------------
// Scripts
  function compileScript(file, stream, dest) {
    const webpackOptions = {
      watch: false,
      devtool: 'inline-source-map',
      resolve: {
        root: [] // Lugares donde se buscaran los scripts
      },
      module: {
        loaders: [
          { test: /\.js$/,
            exclude: /node_modules/,
            loaders: ['ng-annotate', 'babel-loader?presets[]=es2015']
          }
        ]
      },
      output: { filename: path.basename(file), }
    };

    const webpackChangeHandler = function(err, stats) {
      if(err) {
        errorHandler('Webpack')(err);
      }
      gutil.log(stats.toString({
        colors: gutil.colors.supportsColor,
        chunks: false,
        hash: false,
        version: false
      }));
    };

    if (!dest) {
      dest = path.join('.tmp', path.dirname(file.split('/').splice(1).join('/')));
    }

    return stream
    .pipe(gwebpack(webpackOptions, null, webpackChangeHandler))
    .pipe(gulp.dest(dest))
    .pipe(browserSync.stream());

  }

  gulp.task('scripts', function () {
    const files = glob.sync('src/modules/**/*.js');
    return gmerge.apply(null, files
      .map((file) => compileScript(file, gulp.src(file)))
      .filter((stream) => !!stream)
    );
  });

  gulp.task('dist:scripts', function () {
    return compileScript('.tmp/js/app.js',
      gulp.src('src/modules/**/*.js')
        .pipe(gconcat('app.js'))
        .pipe(gulp.dest('.tmp/js')),
    '.tmp/js');
  });

// ---------------------------------------------------------------------------
// Styles
  function compileStyle(stream, dest, env) {
    return stream
    .pipe(gsourcemaps.init())
    .pipe(gsassVariables({
      $env: env
    }))
    .pipe(gsass({
      includePaths: ['.tmp/bower_components', 'node_modules', 'src/']
    })).on('error', errorHandler('Compass'))
    .pipe(gautoprefixer()).on('error', errorHandler('Autoprefixer'))
    .pipe(gsourcemaps.write())
    .pipe(gulp.dest(dest))
    .pipe(browserSync.stream());
  }

  gulp.task('styles', function (cb) {
    return compileStyle(gulp.src([
      'src/modules/**/*.scss',
    ]), '.tmp/modules', 'development');
  });

  gulp.task('dist:styles', function () {
    return compileStyle(
      gulp.src([
        'src/modules/**/*.scss',
        '!src/modules/app/vendor.scss',
      ])
      .pipe(gconcat('app.scss')),
    '.tmp/css', 'production');
  });

  gulp.task('dist:styles:vendor', function () {
    return compileStyle(
      gulp.src([
        'src/modules/app/vendor.scss',
      ]),
    '.tmp/modules/app/', 'production');
  });

// ---------------------------------------------------------------------------
// Partials
  gulp.task('partials', function () {
    return gulp.src([
      'src/**/*.html',
      '!src/index.html',
    ])
    .pipe(ghtmlmin({
      removeEmptyAttributes: true,
      removeAttributeQuotes: true,
      collapseBooleanAttributes: true,
      collapseWhitespace: true
    }))
    .pipe(gangularTemplatecache('partials.js', {
      module: 'app',
    }))
    .pipe(gulp.dest('.tmp/modules/'))
    .pipe(browserSync.stream());
  });

// ---------------------------------------------------------------------------
// Wiredep
  function compileWiredep(files) {

    return gulp.src(['src/index.html'])
    .pipe(gulp.dest('.tmp'))
    .pipe(ginject(gulp.src([
      '.tmp/modules/partials.js'
    ]), {
      starttag: '<!-- inject:partials -->',
      ignorePath: '.tmp',
      addRootSlash: false
    }))
    .pipe(ginject(gulp.src(files, { read: false }), {
      ignorePath: ['src', '.tmp'],
      addRootSlash: false
    }))
    .pipe(wiredep({
      directory: '.tmp/bower_components'
    }))
    .pipe(gulp.dest('.tmp'))
    .pipe(browserSync.stream());

  };

  gulp.task('wiredep', function () {

    return compileWiredep([
      '.tmp/modules/**/*.js',
      '.tmp/modules/**/*.css',
      '!.tmp/modules/app/vendor.css',
      '!.tmp/modules/partials.js',
    ]);

  });

  gulp.task('dist:wiredep', function () {
    return compileWiredep([
      '.tmp/js/**/*.js',
      '.tmp/css/**/*.css',
    ])
  });

// ---------------------------------------------------------------------------
// Watchers
  gulp.task('watch', function () {
    
    gulp.watch([
      'bower.json',
      'src/index.html',
    ],  ['wiredep']);
    
    gulp.watch([
      'src/**/*.html',
      '!src/index.html',
    ], ['partials']);

    gulp.watch([
      'src/modules/**/*.js',
      'src/modules/**/*.scss',
    ], function (event) {
      const ROOT       = path.resolve('.');
      const filepath   = event.path.substr(ROOT.length+1);
      let filetarget = path.join('.tmp', filepath.split('/').splice(1).join('/'));
      if (filetarget.endsWith('.scss')) {
        filetarget = filetarget.substr(0, filetarget.length-5)+'.css';
      }
      if (event.type === 'deleted') {
        return del([filetarget]);
      } else if (filepath.endsWith('.scss')) {
        return compileStyle(gulp.src(filepath), path.dirname(filetarget), 'development');
      } else if (filepath.endsWith('.js')) {
        return compileScript(filepath, gulp.src(filepath));
      }
    });

  });

// ---------------------------------------------------------------------------
// Clean
  gulp.task('clean:dist', function () {
    return del([
      'dist/**/*',
      '!dist/.git/',
      '!dist/.git/**/*',
    ], {
      force: true
    });
  });

  gulp.task('clean:tmp', function () {
    return del([
      '.tmp/**/*',
      '!.tmp/bower_components',
      '!.tmp/bower_components/**/*',
    ], {
      force: true
    });
  });

  gulp.task('clean:cordova', function () {
    return del([
      'www/**/*',
    ], {
      force: true
    });
  });

// ---------------------------------------------------------------------------
// Servidor
  gulp.task('browserSync', () => {
    return browserSync.init({
      ghostMode: false,
      server: {
        baseDir: '.tmp',
        routes: {
          '/assets': 'src/assets/',
          '/assets/fonts/fontawesome': 'node_modules/@fortawesome/fontawesome-free-webfonts/webfonts'
        }
      },
    });
  });

  gulp.task('prepare', (cb) => {
    return runSequence(
      ['clean:tmp'],
      ['partials'],
      ['styles'],
      ['scripts'],
      ['wiredep'],
      cb
    );
  });

  gulp.task('server', (cb) => {
    return runSequence(
      ['watch'],
      ['browserSync'],
      cb
    );
  });

  gulp.task('server:dist', () => {
    return browserSync.init({
      ghostMode: false,
      server: { baseDir: 'dist' }
    });
  });

// ---------------------------------------------------------------------------
// Useref
  gulp.task('dist:useref', function () {

    var htmlFilter = gfilter('*.html', { restore: true });
    var jsFilter = gfilter('**/*.js', { restore: true });
    var cssFilter = gfilter('**/*.css', { restore: true });

    var stream = gulp.src('.tmp/index.html')
      .pipe(guseref())
      .pipe(jsFilter)// .pipe(gsourcemaps.init())
        // .pipe(guglify({ preserveComments: $.uglifySaveLicense })).on('error', errorHandler('Uglify'))
      .pipe(grev())// .pipe(gsourcemaps.write('maps'))
      .pipe(jsFilter.restore)
      .pipe(cssFilter)// .pipe(gsourcemaps.init())
        // .pipe(gcssnano({reduceIdents: false}))
      .pipe(grev())// .pipe(gsourcemaps.write('maps'))
      .pipe(cssFilter.restore)
      .pipe(grevReplace())
      .pipe(htmlFilter)
        // .pipe(ghtmlmin({
        //   removeEmptyAttributes: true,
        //   removeAttributeQuotes: true,
        //   collapseBooleanAttributes: true,
        //   collapseWhitespace: true
        // }))
      .pipe(htmlFilter.restore)
      .pipe(gulp.dest('dist'))
      .pipe(gsize({ title: 'dist', showFiles: true }))

    return stream;

  });

// ---------------------------------------------------------------------------
// Copy

  function copyAction(src, dest) {
    return gulp.src(src)
      .pipe(gfilter(function (file) {
        return file.stat.isFile();
      }))
      .pipe(gulp.dest(dest));
  }
  
  gulp.task('copy:assets:js', function () {
    return copyAction([
      'src/assets/vendor/**/*',
    ], '.tmp/assets/vendor');
  });
  
  gulp.task('copy:cordova', function () {
    return copyAction([
      'dist/**/*',
    ], 'www');
  });
  
  gulp.task('dist:copy:assets', function () {
    return copyAction([
      'src/assets/**/*',
      '!src/assets/js/**/*',
    ], 'dist/assets');
  });
  
  gulp.task('dist:copy:fa', function () {
    return copyAction([
      'node_modules/@fortawesome/fontawesome-free-webfonts/webfonts/**/*',
    ], 'dist/assets/fonts/fontawesome');
  });
  
  gulp.task('dist:copy:vendor', [
    'dist:copy:fa'
  ]);

// ---------------------------------------------------------------------------
// Cordova

  gulp.task('cordova', function (cb) {
    return runSequence(
      ['clean:cordova'],
      ['copy:cordova'],
      cb
    );
  });

// ---------------------------------------------------------------------------
// Dist

  gulp.task('dist', function (cb) {
    return runSequence(
      ['clean:dist', 'clean:tmp'],
      ['copy:assets:js', 'dist:copy:assets', 'dist:copy:vendor'],
      ['partials'],
      ['dist:styles', 'dist:styles:vendor'],
      ['dist:scripts'],
      ['dist:wiredep'],
      ['dist:useref'],
      ['cordova'],
      cb
    );
  });
