// Import semua gambar sepatu (1–48)
import p1_img from "./sepatu1.jpg";
import p2_img from "./sepatu2.jpg";
import p3_img from "./sepatu3.jpg";
import p4_img from "./sepatu4.jpg";
import p5_img from "./sepatu5.jpg";
import p6_img from "./sepatu6.jpg";
import p7_img from "./sepatu7.jpg";
import p8_img from "./sepatu8.jpg";
import p9_img from "./sepatu9.jpg";
import p10_img from "./sepatu10.jpg";
import p11_img from "./sepatu11.jpg";
import p12_img from "./sepatu12.jpg";
import p13_img from "./sepatu13.jpg";
import p14_img from "./sepatu14.jpg";
import p15_img from "./sepatu15.jpg";
import p16_img from "./sepatu16.jpg";
import p17_img from "./sepatu17.jpg";
import p18_img from "./sepatu18.jpg";
import p19_img from "./sepatu19.jpg";
import p20_img from "./sepatu20.jpg";
import p21_img from "./sepatu21.jpg";
import p22_img from "./sepatu22.jpg";
import p23_img from "./sepatu23.jpg";
import p24_img from "./sepatu24.jpg";
import p25_img from "./sepatu25.jpg";
import p26_img from "./sepatu26.jpg";
import p27_img from "./sepatu27.jpg";
import p28_img from "./sepatu28.jpg";
import p29_img from "./sepatu29.jpg";
import p30_img from "./sepatu30.jpg";
import p31_img from "./sepatu31.jpg";
import p32_img from "./sepatu32.jpg";
import p33_img from "./sepatu33.jpg";
import p34_img from "./sepatu34.jpg";
import p35_img from "./sepatu35.jpg";
import p36_img from "./sepatu36.jpg";
import p37_img from "./sepatu37.jpg";
import p38_img from "./sepatu38.jpg";
import p39_img from "./sepatu39.jpg";
import p40_img from "./sepatu40.jpg";
import p41_img from "./sepatu41.jpg";
import p42_img from "./sepatu42.jpg";
import p43_img from "./sepatu43.jpg";
import p44_img from "./sepatu44.jpg";
import p45_img from "./sepatu45.jpg";
import p46_img from "./sepatu46.jpg";


let all_product = [
  {
    id: 1,
    name: "Velare Amora",
    category: "women",
    image: p1_img,
    new_price: 80.0,
    old_price: 120.0,
  },
  {
    id: 2,
    name: "Velare Celeste",
    category: "women",
    image: p2_img,
    new_price: 75.0,
    old_price: 110.0,
  },
  {
    id: 3,
    name: "Velare Seraphine",
    category: "women",
    image: p3_img,
    new_price: 90.0,
    old_price: 130.0,
  },
  {
    id: 4,
    name: "Velare Colette",
    category: "women",
    image: p4_img,
    new_price: 70.0,
    old_price: 100.0,
  },
  {
    id: 5,
    name: "Velare Marquise",
    category: "women",
    image: p5_img,
    new_price: 85.0,
    old_price: 125.0,
  },
  {
    id: 6,
    name: "Velare Lucienne",
    category: "women",
    image: p6_img,
    new_price: 88.0,
    old_price: 130.0,
  },
  {
    id: 7,
    name: "Velare Élise",
    category: "women",
    image: p7_img,
    new_price: 82.0,
    old_price: 120.0,
  },
  {
    id: 8,
    name: "Velare Juliette",
    category: "women",
    image: p8_img,
    new_price: 95.0,
    old_price: 140.0,
  },
  {
    id: 9,
    name: "Velare Margaux",
    category: "women",
    image: p9_img,
    new_price: 100.0,
    old_price: 150.0,
  },
  {
    id: 10,
    name: "Velare Odette",
    category: "women",
    image: p10_img,
    new_price: 78.0,
    old_price: 115.0,
  },
  {
    id: 11,
    name: "Velare Amélie",
    category: "women",
    image: p11_img,
    new_price: 80.0,
    old_price: 120.0,
  },
  {
    id: 12,
    name: "Velare Marigold",
    category: "women",
    image: p12_img,
    new_price: 88.0,
    old_price: 130.0,
  },
  {
    id: 13,
    name: "Velare Vivienne",
    category: "women",
    image: p13_img,
    new_price: 76.0,
    old_price: 115.0,
  },
  {
    id: 14,
    name: "Velare Noelle",
    category: "women",
    image: p14_img,
    new_price: 84.0,
    old_price: 125.0,
  },
  {
    id: 15,
    name: "Velare Giselle",
    category: "women",
    image: p15_img,
    new_price: 90.0,
    old_price: 135.0,
  },
  {
    id: 16,
    name: "Velare Chérie",
    category: "women",
    image: p16_img,
    new_price: 89.0,
    old_price: 130.0,
  },
  {
    id: 17,
    name: "Velare Liora",
    category: "women",
    image: p17_img,
    new_price: 79.0,
    old_price: 115.0,
  },
  {
    id: 18,
    name: "Velare Florence",
    category: "women",
    image: p18_img,
    new_price: 85.0,
    old_price: 125.0,
  },
  {
    id: 19,
    name: "Velare Amora Luxe",
    category: "women",
    image: p19_img,
    new_price: 92.0,
    old_price: 140.0,
  },
  {
    id: 20,
    name: "Velare Estelle",
    category: "women",
    image: p20_img,
    new_price: 83.0,
    old_price: 120.0,
  },

  {
    id: 21,
    name: "Velare Classic Kids",
    category: "kids",
    image: p21_img,
    new_price: 87.0,
    old_price: 125.0,
  },
  {
    id: 22,
    name: "Velare Bloom",
    category: "kids",
    image: p22_img,
    new_price: 91.0,
    old_price: 135.0,
  },
  {
    id: 23,
    name: "Velare Spark",
    category: "kids",
    image: p23_img,
    new_price: 86.0,
    old_price: 125.0,
  },
  {
    id: 24,
    name: "Velare Mini Step",
    category: "kids",
    image: p24_img,
    new_price: 78.0,
    old_price: 110.0,
  },
  {
    id: 25,
    name: "Velare Twinkle",
    category: "kids",
    image: p25_img,
    new_price: 80.0,
    old_price: 120.0,
  },
  {
    id: 26,
    name: "Velare Cozy Run",
    category: "kids",
    image: p26_img,
    new_price: 88.0,
    old_price: 130.0,
  },
  {
    id: 27,
    name: "Velare Jet",
    category: "kids",
    image: p27_img,
    new_price: 90.0,
    old_price: 135.0,
  },
  {
    id: 28,
    name: "Velare Comet",
    category: "kids",
    image: p28_img,
    new_price: 95.0,
    old_price: 140.0,
  },
  {
    id: 29,
    name: "Velare Aero",
    category: "kids",
    image: p29_img,
    new_price: 83.0,
    old_price: 120.0,
  },
  {
    id: 30,
    name: "Velare Kiki",
    category: "kids",
    image: p30_img,
    new_price: 86.0,
    old_price: 125.0,
  },
  {
    id: 31,
    name: "Velare Tella",
    category: "kids",
    image: p31_img,
    new_price: 88.0,
    old_price: 130.0,
  },
  {
    id: 32,
    name: "Velare Nova",
    category: "kids",
    image: p32_img,
    new_price: 84.0,
    old_price: 120.0,
  },
  {
    id: 33,
    name: "Velare Zuzu",
    category: "kids",
    image: p33_img,
    new_price: 76.0,
    old_price: 110.0,
  },
  {
    id: 34,
    name: "Velare Sprint",
    category: "kids",
    image: p34_img,
    new_price: 92.0,
    old_price: 140.0,
  },

  {
    id: 35,
    name: "Velare Monarch",
    category: "men",
    image: p35_img,
    new_price: 79.0,
    old_price: 115.0,
  },
  {
    id: 36,
    name: "Velare Orion",
    category: "men",
    image: p36_img,
    new_price: 87.0,
    old_price: 130.0,
  },
  {
    id: 37,
    name: "Velare Atlas",
    category: "men",
    image: p37_img,
    new_price: 85.0,
    old_price: 125.0,
  },
  {
    id: 38,
    name: "Velare Roland",
    category: "men",
    image: p38_img,
    new_price: 89.0,
    old_price: 135.0,
  },
  {
    id: 39,
    name: "Velare Dante",
    category: "men",
    image: p39_img,
    new_price: 93.0,
    old_price: 140.0,
  },
  {
    id: 40,
    name: "Velare Hugo",
    category: "men",
    image: p40_img,
    new_price: 90.0,
    old_price: 135.0,
  },
  {
    id: 41,
    name: "Velare Byron",
    category: "men",
    image: p41_img,
    new_price: 95.0,
    old_price: 145.0,
  },
  {
    id: 42,
    name: "Velare Nero",
    category: "men",
    image: p42_img,
    new_price: 88.0,
    old_price: 130.0,
  },
  {
    id: 43,
    name: "Velare Luca",
    category: "men",
    image: p43_img,
    new_price: 82.0,
    old_price: 120.0,
  },
  {
    id: 44,
    name: "Velare Arno",
    category: "men",
    image: p44_img,
    new_price: 85.0,
    old_price: 125.0,
  },
  {
    id: 45,
    name: "Velare Titan",
    category: "men",
    image: p45_img,
    new_price: 90.0,
    old_price: 140.0,
  },
  {
    id: 46,
    name: "Velare Garrick",
    category: "men",
    image: p46_img,
    new_price: 87.0,
    old_price: 130.0,
  },


];

export default all_product;
