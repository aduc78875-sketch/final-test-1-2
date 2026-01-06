// News data
const newsData = [
    {
        id: 1,
        title: "Workshop: Nghệ thuật pha chế tại nhà",
        excerpt: "Học cách tạo ra ly Latte Art hình trái tim chuẩn vị ngay tại căn bếp của bạn.",
        image: "https://th.bing.com/th/id/R.5ed2b29538980deebab88553d00f659c?rik=P0yUCmfy5Z86Cg&riu=http%3a%2f%2fobsessedwithcoffee.com%2fwp-content%2fuploads%2f2022%2f09%2fdifferent-coffee-around-the-world.jpg&ehk=y22eEtlgYRhI4mGcNLZPBfcU%2bQxhsI%2f6fYVKXNNii8s%3d&risl=&pid=ImgRaw&r=0",
        day: "15",
        month: "Th10"
    },
    {
        id: 2,
        title: "Ra mắt Bộ sưu tập Mùa Đông",
        excerpt: "Hương vị ấm áp của gừng, quế và socola nóng đã sẵn sàng phục vụ bạn.",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        day: "02",
        month: "Th11"
    },
    {
        id: 3,
        title: "Hành trình từ Nông trại đến Tách cà phê",
        excerpt: "Chuyến đi thực tế đến Buôn Ma Thuột gặp gỡ những người nông dân tâm huyết.",
        image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        day: "20",
        month: "Th11"
    },
    {
        id: 4,
        title: "Đêm nhạc Acoustic: Giai điệu mùa thu",
        excerpt: "Thưởng thức cà phê trong không gian lãng mạn cùng những bản tình ca.",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        day: "25",
        month: "Th11"
    },
    {
        id: 5,
        title: "Chiến dịch Sống Xanh cùng 4Dreamer",
        excerpt: "Giảm 10% khi mang bình cá nhân. Cam kết sử dụng ống hút giấy.",
        image: "https://images.unsplash.com/photo-1532635241-17e820acc59f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        day: "05",
        month: "Th12"
    },
    {
        id: 6,
        title: "Tri ân khách hàng thân thiết 2025",
        excerpt: "Cơ hội nhận thẻ Gold Member và hàng ngàn voucher miễn phí.",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        day: "12",
        month: "Th12"
    },
    {
        id: 7,
        title: "Cách phân biệt Arabica và Robusta",
        excerpt: "Kiến thức cơ bản giúp bạn trở thành người sành cà phê chính hiệu.",
        image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        day: "18",
        month: "Th12"
    },
    {
        id: 8,
        title: "Menu Giáng Sinh Special",
        excerpt: "Món quà ngọt ngào dành tặng người thương trong đêm Noel.",
        image: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        day: "24",
        month: "Th12"
    },
    {
        id: 9,
        title: "Chào đón năm mới 2026",
        excerpt: "Lịch hoạt động và các chương trình khuyến mãi dịp Tết Dương Lịch.",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        day: "01",
        month: "Th01"
    },
    {
        id: 10,
        title: "Khám phá nguồn gốc cà phê Việt Nam",
        excerpt: "Những vùng trồng cà phê nổi tiếng và đặc điểm của từng dòng cà phê.",
        image: "https://vlstudies.files.wordpress.com/2022/09/vietnamese-coffee-02.jpg",
        day: "08",
        month: "Th01"
    },
    {
        id: 11,
        title: "Làm quen với máy pha cà phê espresso",
        excerpt: "Hướng dẫn chi tiết cách sử dụng và bảo dưỡng máy espresso chuyên nghiệp.",
        image: "https://tse4.mm.bing.net/th/id/OIP.JU_vCRoMv1a8f5IqdI2D8wHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
        day: "15",
        month: "Th01"
    },
    {
        id: 12,
        title: "Cà phê và sức khỏe: Sự thật hay hư cấu?",
        excerpt: "Những lợi ích và lưu ý khi uống cà phê hàng ngày cho sức khỏe.",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        day: "22",
        month: "Th01"
    }
];

// Pagination config
const ITEMS_PER_PAGE = 6;
let currentPage = 1;
let filteredNews = [...newsData];

// Initialize pagination on page load
document.addEventListener('DOMContentLoaded', function() {
    renderNewsGrid();
    updatePagination();
    setupSearchFilter();
});

// Render news grid with current page
function renderNewsGrid() {
    const grid = document.getElementById('news-grid');
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const pageNews = filteredNews.slice(start, end);

    grid.innerHTML = pageNews.map(news => `
        <article class="news-card">
            <div class="news-img">
                <img src="${news.image}" alt="${news.title}">
                <div class="date-badge"><span class="day">${news.day}</span><span class="month">${news.month}</span></div>
            </div>
            <div class="news-content">
                <h3 class="news-title"><a href="#">${news.title}</a></h3>
                <p class="news-excerpt">${news.excerpt}</p>
                <a href="#" class="read-more">Xem chi tiết <i class="fa-solid fa-arrow-right"></i></a>
            </div>
        </article>
    `).join('');
}

// Update pagination buttons
function updatePagination() {
    const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);
    const pageNumbersContainer = document.getElementById('page-numbers');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    // Generate page number buttons
    let pageButtons = '';
    for (let i = 1; i <= totalPages; i++) {
        const activeClass = i === currentPage ? 'active' : '';
        pageButtons += `<button class="page-btn ${activeClass}" data-page="${i}">${i}</button>`;
    }
    pageNumbersContainer.innerHTML = pageButtons;

    // Add click handlers to page buttons
    document.querySelectorAll('[data-page]').forEach(btn => {
        btn.addEventListener('click', function() {
            currentPage = parseInt(this.dataset.page);
            renderNewsGrid();
            updatePagination();
            scrollToNews();
        });
    });

    // Update prev/next button states
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;

    prevBtn.onclick = (e) => {
        e.preventDefault();
        if (currentPage > 1) {
            currentPage--;
            renderNewsGrid();
            updatePagination();
            scrollToNews();
        }
    };

    nextBtn.onclick = (e) => {
        e.preventDefault();
        if (currentPage < totalPages) {
            currentPage++;
            renderNewsGrid();
            updatePagination();
            scrollToNews();
        }
    };
}

// Search filter functionality
function setupSearchFilter() {
    const searchInput = document.getElementById('news-search');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            filteredNews = newsData.filter(news => 
                news.title.toLowerCase().includes(query) || 
                news.excerpt.toLowerCase().includes(query)
            );
            currentPage = 1;
            renderNewsGrid();
            updatePagination();
        });
    }
}

// Scroll to news section when changing pages
function scrollToNews() {
    const newsSection = document.getElementById('news');
    if (newsSection) {
        newsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}
