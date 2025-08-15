
class Audience{
    private static nextId = 1
    public id: number;
    public name: string;
    public email: string;
    public phone: string;

    constructor(id: number, name: string, email: string, phone: string) {
        this.id = Audience.nextId++;
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone=phone
    }
    getDetails(): string{
        return `ID:${this.id},NAME:${this.name},EMAIL:${this.email},PHONE:${this.phone}`
    }
}

abstract class Movie{

    private static nextId = 1;
    public id: number;
    public title: string;
    public genre: string;
    public ticketPrice: number;
    public isShowing: boolean=false;

    constructor(id: number, title: string, genre: string, ticketPrice: number, isShowing: boolean) {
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
    abstract calculateTicketCost(quantity: number): number;
    abstract getSpecialOffers(): string[];
    abstract getMovieInfo(): string;
}

class ActionMovie extends Movie{
    getSpecialOffers(): string[] {
        return ["Mien phi bap rang", "Tang poster"];
    }
    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity;
    }
    getMovieInfo(): string {
        return "phim hanh dong gay can, ky xao hoanh trang";

    }

}
class ComedyMovie extends Movie{
    getSpecialOffers(): string[] {
        return ["Giam 10 % cho nhom tren 4 nguoi"];
    }
    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity;
    }
    getMovieInfo(): string {
        return "Phim nhe nhang vui nhon hcill chill thooi";

    }
}
class AnimationMovie extends Movie{
    getSpecialOffers(): string[] {
        return ["Giam gia cho tre em duoi 12 tuoi"];
    }
    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity;
    }
    getMovieInfo(): string {
        return "Phim hoat hinh voi hinh anh song dong";

    }
}

class TicketBooking{
    private static nextId = 1;
    public bookingId: number;
    public audience: string;
    public movie: string;
    public quantity: number;
    public totalPrice: number;

    constructor(bookingId: number, audience: string, movie: string, quantity: number, totalPrice: number) {
        this.bookingId = TicketBooking.nextId++;
        this.bookingId = bookingId;
        this.audience = audience;
        this.movie = movie;
        this.quantity = quantity;
        this.totalPrice = totalPrice;
    }
    getDetails() {
        return `ID:${this.bookingId},AUDIENCE:${this.audience},MOVIE:${this.movie},QUANTITY:${this.quantity},TOTAL PRICE:${this.totalPrice}`
    }
}

class Cinema {
    public movies: Movie[]=[];
    public audiences: Audience[]=[];
    public bookings: TicketBooking[]=[];

    constructor(movies: Movie[], audiences: Audience[], bookings: TicketBooking[]) {
        this.movies = movies;
        this.audiences = audiences;
        this.bookings = bookings;
    }

    addMovie(movie: Movie): void{
        this.movies.push(movie);
        movie.startShow();
        console.log(`da them phim${movie.title}. Bat dau chieu`);       
    }
    addAudience(id:number,name: string, email: string, phone: string): Audience{
        const audience = new Audience(id,name, email, phone);
        this.audiences.push(audience);
        console.log(`da them khan gia: ${audience.getDetails()}`);
        return audience;
    }

        findMovieById(collection: Movie[], id: number): Movie | undefined {
       return collection.find(m => m.id === id);
   }

   findAudienceById(collection: Audience[], id: number): Audience | undefined {
       return collection.find(a => a.id === id);
   }

   findTicketBookingById(collection: TicketBooking[], id: number): TicketBooking | undefined {
       return collection.find(b => b.bookingId === id);
    }



    bookTickets(audienceId: number, movieId: number, quantity: number): TicketBooking | null{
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


        listShowingMovies(): void {
        console.log("Danh sach phim dang chieu:");
        this.movies.filter(m => m.isShowing).forEach(m => {
            console.log(`[${m.id}] ${m.title} - ${m.genre} - ${m.getMovieInfo()}`);
        });
    }

     
    listAudienceBookings(audienceId: number): void {
        console.log(`Danh sach dat ve cua khan gia:  ${audienceId}:`);
        this.bookings.filter(b => b.audience.id === audienceId)
            .forEach(b => console.log(b.getDetails()));
    }

     calculateTotalRevenue(): number {
        return this.bookings.reduce((sum, b) => sum + b.totalPrice, 0);
    }

    getMovieGenreCount(): void {
        const genreCount = this.movies.reduce((acc, movie) => {
            acc[movie.genre] = (acc[movie.genre] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        console.log("so luong phim theo the loai:", genreCount);
    }

     getMovieSpecialOffers(movieId: number): void {
        const movie = this.findMovieById(this.movies, movieId);
        if (movie) {
            console.log(`uu dai cho phim "${movie.title}":`, movie.getSpecialOffers());
        }
    }

}

while(true){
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

