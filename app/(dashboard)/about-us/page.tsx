import LaptopHeader from "@/elements/laptopHeader";
import MobileHeader from "@/elements/mobileHeader";
import TrustBox from "@/elements/trustBox";
import Footer from "@/elements/footer";
import Link from "next/link";


const page = () => {

    return (
        <div className="">
            <LaptopHeader />
            <MobileHeader />
            <br /><br /><br />
            <div className="flex flex-col items-center text-center">
                <b className="text_big_size opacity-90 text-gray-900">درباره جی اس تولز</b>
                <br />
                <p className="text_small_size w-[50%] opacity-60">جی اس تولز یک فروشگاه تخصصی ابزار آلات است که با هدف ارائه ابزارهای باکیفیت، اصیل و کاربردی برای کاربران خانگی، صنعتگران و متخصصان فعالیت می‌کند</p>
                <br />
                <div className="button_box_info flex items-center gap-5">
                    <Link href={"/contact-us"}><button className="imgShadow py-4 px-6 rounded-2xl border-1 border-rose-600 text-rose-600">تماس با ما</button></Link>
                    <Link href={"/"}><button className="imgShadow py-4 px-6 rounded-2xl bg-rose-600 text-white">مشاهده محصولات</button></Link>
                </div>
            </div>
            <br /><br /><br /><br />
            <div className="flex justify-center items-center w-full">
                <div className=" flex flex-col items-end w-[85%] border-1 border-gray-300 bg-gray-100 rounded-3xl py-5 px-7">
                    <b className="text_big_size opacity-90 text-gray-900">داستان جی اس تولز</b>
                    <br />
                    <br />
                    <p className="text_small_size2 text-right opacity-80 mb-10 leading-8">جی اس تولز با هدف ایجاد یک مرجع تخصصی برای خرید ابزار شروع به فعالیت کرد. ما تلاش می‌کنیم مجموعه‌ای کامل از ابزارهای دستی، برقی، صنعتی، بادی و بنزینی را از برندهای معتبر در اختیار مشتریان قرار دهیم</p>
                    <p className="text_small_size2  opacity-80 leading-8 text-right">هدف ما فقط فروش ابزار نیست؛ بلکه ارائه راهنمایی تخصصی، انتخاب درست محصول و ایجاد تجربه‌ای مطمئن برای مشتریان است</p>
                </div>
            </div>
            <br /><br /><br /><br />
            <div className="w-full flex flex-col items-center">
                <b className="text_big_size opacity-90 text-gray-900">چرا جی اس تولس؟</b>
                <br />
                <TrustBox />
            </div>
            <br /><br /><br /><br /><br /><br />
            <div className="flex justify-center items-center w-full">
                <div className=" flex flex-col items-end w-[85%] border-1 border-gray-300 rounded-3xl py-5 px-7npm ">
                    <b className="text_big_size opacity-90 text-gray-900">خرید ابزار از جی اس تولز</b>
                    <br />
                    <br />
                    <p className="text_small_size2 text-right opacity-80 mb-10 leading-8 text-right">اگر به دنبال خرید ابزار دستی، ابزار برقی، ابزار صنعتی و تجهیزات حرفه‌ای هستید، جی اس تولز انتخابی مناسب برای شماست. ما با ارائه محصولات متنوع، قیمت مناسب، ضمانت اصالت کالا و پشتیبانی تخصصی تلاش می‌کنیم تجربه‌ای مطمئن از خرید آنلاین ابزار ایجاد کنیم</p>
                </div>
            </div>
            <br /><br /><br /><br /><br />
            <Footer />
        </div>
    );
}

export default page;




