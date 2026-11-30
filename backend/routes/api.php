<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\PartnerController;
use App\Http\Controllers\Api\JobApplicationController;
use App\Http\Controllers\Api\AdminAuthController;
use App\Http\Controllers\Api\AdminProjectController;
use App\Http\Controllers\Api\TestimonialController;
use App\Http\Controllers\Api\AdminTestimonialController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\AdminClientController;
use App\Http\Controllers\Api\AdminClientSectorController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\AdminNewsController;
use App\Http\Controllers\Api\AdminJobVacancyController;
use App\Http\Controllers\Api\HomeContentController;
use App\Http\Controllers\Api\AdminPartnerController;
use App\Http\Controllers\Api\PartnerDirectoryController;
use App\Http\Controllers\Api\AdminServiceController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\AdminGalleryController;
use App\Http\Controllers\Api\GalleryController;                                                                         // Public form endpoints
Route::post('/contact', [ContactController::class, 'store']);
Route::post('/partner', [PartnerController::class, 'store']);
Route::post('/job-application', [JobApplicationController::class, 'store']);
// Public news
Route::get('/news', [NewsController::class, 'index']);
Route::get('/news/{slug}', [NewsController::class, 'show']);

// Public content
Route::get('/testimonials', [TestimonialController::class, 'index']);
Route::get('/clients', [ClientController::class, 'index']);
Route::get('/projects', [AdminProjectController::class, 'index']);
// Public job vacancies
Route::get('/job-vacancies', [AdminJobVacancyController::class, 'publicIndex']);
Route::get('/home-content', [HomeContentController::class, 'publicIndex']);
// Public partner directory
Route::get('/partners', [PartnerDirectoryController::class, 'index']);
// Public services
Route::get('/services', [ServiceController::class, 'index']);
Route::get('/services/{slug}', [ServiceController::class, 'show']);
Route::get('/gallery', [GalleryController::class, 'index']);
// Admin login
Route::post('/admin/login', [AdminAuthController::class, 'login']);

// Protected admin endpoints
Route::middleware(['admin.token', 'admin'])->prefix('admin')->group(function () {

    // Authentication
    Route::post('/logout', [AdminAuthController::class, 'logout']);

// Homepage content management
    Route::get('/home-content', [HomeContentController::class, 'index']);
    Route::put('/home-content', [HomeContentController::class, 'update']);
    Route::post('/home-content/video', [HomeContentController::class, 'uploadVideo']);
    Route::delete('/home-content/video', [HomeContentController::class, 'deleteVideo']);
//gallery managment
    Route::get('/gallery', [AdminGalleryController::class, 'index']);
    Route::post('/gallery', [AdminGalleryController::class, 'store']); 
    Route::put('/gallery/{galleryItem}', [AdminGalleryController::class, 'update']);
    Route::post('/gallery/{galleryItem}/image', [AdminGalleryController::class, 'uploadImage']);
    Route::delete('/gallery/{galleryItem}', [AdminGalleryController::class, 'destroy']);
    // Partner directory management
    Route::get('/partners', [AdminPartnerController::class, 'index']);
    Route::post('/partners', [AdminPartnerController::class, 'store']);
    Route::put('/partners/{partner}', [AdminPartnerController::class, 'update']);
    Route::delete('/partners/{partner}', [AdminPartnerController::class, 'destroy']);
    Route::post('/partners/{partner}/logo', [AdminPartnerController::class, 'uploadLogo']);
    // Service management
    Route::get('/services', [AdminServiceController::class, 'index']);
    Route::post('/services', [AdminServiceController::class, 'store']);
    Route::put('/services/{service}', [AdminServiceController::class, 'update']);
    Route::delete('/services/{service}', [AdminServiceController::class, 'destroy']);
    Route::post('/services/{service}/image', [AdminServiceController::class, 'uploadImage']);
    // Project management
    Route::get('/projects', [AdminProjectController::class, 'adminIndex']);
    Route::post('/projects', [AdminProjectController::class, 'store']);
    Route::put('/projects/{project}', [AdminProjectController::class, 'update']);
    Route::delete('/projects/{project}', [AdminProjectController::class, 'destroy']);

    // Testimonial management
    Route::get('/testimonials', [AdminTestimonialController::class, 'adminIndex']);
    Route::post('/testimonials', [AdminTestimonialController::class, 'store']);
    Route::put('/testimonials/{testimonial}', [AdminTestimonialController::class, 'update']);
    Route::delete('/testimonials/{testimonial}', [AdminTestimonialController::class, 'destroy']);

    // Client organization management
    Route::get('/clients', [AdminClientController::class, 'adminIndex']);
    Route::post('/clients', [AdminClientController::class, 'store']);
    Route::put('/clients/{client}', [AdminClientController::class, 'update']);
    Route::delete('/clients/{client}', [AdminClientController::class, 'destroy']);

    // Client sector management
    Route::get('/client-sectors', [AdminClientSectorController::class, 'adminIndex']);
    Route::post('/client-sectors', [AdminClientSectorController::class, 'store']);
    Route::put('/client-sectors/{clientSector}', [AdminClientSectorController::class, 'update']);
    Route::delete('/client-sectors/{clientSector}', [AdminClientSectorController::class, 'destroy']);

    // News management
    Route::get('/news', [AdminNewsController::class, 'index']);
    Route::post('/news', [AdminNewsController::class, 'store']);
    Route::post('/news/{news}', [AdminNewsController::class, 'update']);
    Route::delete('/news/{news}', [AdminNewsController::class, 'destroy']);                                                      // Job vacancy management
    Route::get('/job-vacancies', [AdminJobVacancyController::class, 'index']);
    Route::post('/job-vacancies', [AdminJobVacancyController::class, 'store']);
    Route::put('/job-vacancies/{jobVacancy}', [AdminJobVacancyController::class, 'update']);
    Route::delete('/job-vacancies/{jobVacancy}', [AdminJobVacancyController::class, 'destroy']);
});
