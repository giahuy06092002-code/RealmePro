<?php

function realme_theme_assets() {
    // Tạo version thay đổi liên tục để chống cache khi đang code
    $dev_ver = time(); 

    // --- 1. STYLES ---
    wp_enqueue_style(
        'google-fonts',
        'https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap',
        array(),
        null
    );

    wp_enqueue_style(
        'swiper-css',
        'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css',
        array(),
        '11'
    );

    wp_enqueue_style(
        'main-style',
        get_template_directory_uri() . '/assets/css/main.css',
        array('swiper-css'),
        $dev_ver
    );

    // --- 2. SCRIPTS (Thư viện bên ngoài) ---
    
    // Swiper JS
    wp_enqueue_script(
        'swiper-js',
        'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js',
        array(),
        '11',
        true
    );

    // GSAP Core
    wp_enqueue_script(
        'gsap-js', 
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js', 
        array(), 
        '3.12.5', 
        true
    );
    
    // GSAP ScrollTrigger (phụ thuộc vào gsap-js)
    wp_enqueue_script(
        'gsap-st', 
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js', 
        array('gsap-js'), 
        '3.12.5', 
        true
    );

    // --- 3. MAIN JS (File thực thi chính) ---
    // QUAN TRỌNG: Phải phụ thuộc vào cả swiper-js và gsap-st
    wp_enqueue_script(
        'main-js',
        get_template_directory_uri() . '/assets/js/main.js', // Kiểm tra lại đường dẫn này (js/ hay assets/js/)
        array('swiper-js', 'gsap-st'), 
        $dev_ver,
        true
    );
}

add_action('wp_enqueue_scripts', 'realme_theme_assets');