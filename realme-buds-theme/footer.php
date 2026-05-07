<!-- FOOTER -->
<footer>
    <p>© <?php echo date('Y'); ?> - My Theme</p>
</footer>

<?php wp_footer(); ?>
</body>


<script>
const swiper = new Swiper('.banner-swiper', {
    loop: true,
    autoplay: {
        delay: 4000,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});
</script>
</html>