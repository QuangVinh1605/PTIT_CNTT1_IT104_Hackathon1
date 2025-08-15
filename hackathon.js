"use strict";
class Audience {
    constructor(id, name, email, phone) {
        this.id = Audience.nextId++;
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails() {
        return `ID:${this.id},NAME:${this.name},EMAIL:${this.email},PHONE:${this.phone}`;
    }
}
Audience.nextId = 1;
class Movie {
    constructor(id, title, genre, ticketPrice, isShowing) {
        this.isShowing = false;
        this.id = Movie.nextId++;
        this.id = id;
        this.title = title;
        this.genre = genre;
        this.ticketPrice = ticketPrice;
        this.isShowing = isShowing;
    }
    startShow() {
        this.isShowing = true;
    }
    stopShow() {
        this.isShowing = false;
    }
}
Movie.nextId = 1;
class ActionMovie extends Movie {
    getSpecialOffers() {
        return ["Mien phi bap rang", "Tang poster"];
    }
    calculateTicketCost(quantity) {
        return this.ticketPrice * quantity;
    }
    getMovieInfo() {
        return "phim hanh dong gay can, ky xao hoanh trang";
    }
}
class ComedyMovie extends Movie {
    getSpecialOffers() {
        return ["Giam 10 % cho nhom tren 4 nguoi"];
    }
    calculateTicketCost(quantity) {
        return this.ticketPrice * quantity;
    }
    getMovieInfo() {
        return "Phim nhe nhang vui nhon hcill chill thooi";
    }
}
class AnimationMovie extends Movie {
    getSpecialOffers() {
        return ["Giam gia cho tre em duoi 12 tuoi"];
    }
    calculateTicketCost(quantity) {
        return this.ticketPrice * quantity;
    }
    getMovieInfo() {
        return "Phim hoat hinh voi hinh anh song dong";
    }
}
class TicketBooking {
    constructor(bookingId, audience, movie, quantity, totalPrice) {
        this.bookingId = TicketBooking.nextId++;
        this.bookingId = bookingId;
        this.audience = audience;
        this.movie = movie;
        this.quantity = quantity;
        this.totalPrice = totalPrice;
    }
    getDetails() {
        return `ID:${this.bookingId},AUDIENCE:${this.audience},MOVIE:${this.movie},QUANTITY:${this.quantity},TOTAL PRICE:${this.totalPrice}`;
    }
}
TicketBooking.nextId = 1;
class Cinema {
    constructor(movies, audiences, bookings) {
        this.movies = [];
        this.audiences = [];
        this.bookings = [];
        this.movies = movies;
        this.audiences = audiences;
        this.bookings = bookings;
    }
    addMovie(movie) {
        this.movies.push(movie);
        movie.startShow();
        console.log(`da them phim${movie.title}. Bat dau chieu`);
    }
    addAudience(id, name, email, phone) {
        const audience = new Audience(id, name, email, phone);
        this.audiences.push(audience);
        console.log(`da them khan gia: ${audience.getDetails()}`);
        return audience;
    }
    findMovieById(collection, id) {
        return collection.find(m => m.id === id);
    }
    findAudienceById(collection, id) {
        return collection.find(a => a.id === id);
    }
    findTicketBookingById(collection, id) {
        return collection.find(b => b.bookingId === id);
    }
    bookTickets(audienceId, movieId, quantity) {
        const audience = this.findAudienceById(this.audiences, audienceId);
        const movie = this.findMovieById(this.movies, movieId);
        if (!audience || !movie || !movie.isShowing) {
            console.log("khong the dat ve. vui long  kiem tra lai trang thai phim");
            return null;
        }
        const booking = new TicketBooking(audience, movie, quantity);
        this.bookings.push(booking);
        console.log(`dat ve thanh cong: ${booking.getDetails()}`);
        return booking;
    }
    listShowingMovies() {
        console.log("Danh sach phim dang chieu:");
        this.movies.filter(m => m.isShowing).forEach(m => {
            console.log(`[${m.id}] ${m.title} - ${m.genre} - ${m.getMovieInfo()}`);
        });
    }
    listAudienceBookings(audienceId) {
        console.log(`Danh sach dat ve cua khan gia:  ${audienceId}:`);
        this.bookings.filter(b => b.audience.id === audienceId)
            .forEach(b => console.log(b.getDetails()));
    }
    calculateTotalRevenue() {
        return this.bookings.reduce((sum, b) => sum + b.totalPrice, 0);
    }
    getMovieGenreCount() {
        const genreCount = this.movies.reduce((acc, movie) => {
            acc[movie.genre] = (acc[movie.genre] || 0) + 1;
            return acc;
        }, {});
        console.log("so luong phim theo the loai:", genreCount);
    }
    getMovieSpecialOffers(movieId) {
        const movie = this.findMovieById(this.movies, movieId);
        if (movie) {
            console.log(`uu dai cho phim "${movie.title}":`, movie.getSpecialOffers());
        }
    }
}
while (true) {
    console.log(`\n----------MENU----------`);
    console.log(`1.thêm khán giả mới`);
    console.log(` 2.thêm phim mới(chọn loại: ActionMovie,ComedyMovie,AnimationMovie)`);
    console.log(`3.Đặt vé(chọn khán giả, chọn rạp phim, nhập số luọng vé)`);
    console.log(`4.Ngừng chiếu phim`);
    console.log(`5.Hiển thị danh sách phim đang chiếu`);
    console.log(`6.Hiển thị các đặt vé của một khán giả`);
    console.log(` 7.Tính và hiển thị tổng doanh thu`);
    console.log(`8.Đếm số luọng từng thể loại phim`);
    console.log(`9.tìm kiếm và hiển thị thông tin bằng mã định danh`);
    console.log(`10.hiển thị ưu đãi của một phim`);
    console.log(`11. thoát chương trình`);
    const choice = Number(prompt("Chọn chức năng: "));
    switch (choice) {
        case 1: {
            let id = Number(prompt("nhap id"));
            let name = prompt("nhap ten");
            let email = prompt("nhap dia chi email");
            let phone = prompt("nhap so dien thoai");
            addAudience(id, name, email, phone);
            break;
        }
        default:
            console.log(`lua chon khong hop le vui long chon lai`);
    }
}
