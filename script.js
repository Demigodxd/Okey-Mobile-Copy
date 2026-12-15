const WHATSAPP_NUMBER = '2348037142256';
const products = [
  {
    "id": "iphone-18-pro-max",
    "name": "iPhone 18 Pro Max",
    "brand": "Apple",
    "group": "iphone-18",
    "collection": "iPhone",
    "tag": "Pro Max",
    "image": "images/catalog/iphone-18-pro-max.webp",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB, 2TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB",
      "2TB"
    ]
  },
  {
    "id": "iphone-18-pro",
    "name": "iPhone 18 Pro",
    "brand": "Apple",
    "group": "iphone-18",
    "collection": "iPhone",
    "tag": "Pro",
    "image": "images/catalog/iphone-18-pro.webp",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB, 2TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB",
      "2TB"
    ]
  },
  {
    "id": "iphone-17-pro-max",
    "name": "iPhone 17 Pro Max",
    "brand": "Apple",
    "group": "iphone-17",
    "collection": "iPhone",
    "tag": "Pro Max",
    "image": "images/catalog/iphone-17-pro-max.webp",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB, 2TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB",
      "2TB"
    ]
  },
  {
    "id": "iphone-17-pro",
    "name": "iPhone 17 Pro",
    "brand": "Apple",
    "group": "iphone-17",
    "collection": "iPhone",
    "tag": "Pro",
    "image": "images/catalog/iphone-17-pro.webp",
    "description": "Storage options to enquire about: 256GB, 1TB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "1TB",
      "512GB"
    ]
  },
  {
    "id": "iphone-17",
    "name": "iPhone 17",
    "brand": "Apple",
    "group": "iphone-17",
    "collection": "iPhone",
    "tag": "iPhone",
    "image": "images/catalog/iphone-17.webp",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-17-air",
    "name": "iPhone Air",
    "brand": "Apple",
    "group": "iphone-17",
    "collection": "iPhone",
    "tag": "iPhone",
    "image": "images/catalog/iphone-17-air.webp",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "iphone-17e",
    "name": "iPhone 17e",
    "brand": "Apple",
    "group": "iphone-17",
    "collection": "iPhone",
    "tag": "iPhone",
    "image": "images/catalog/iphone-17e.webp",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-16-pro-max",
    "name": "iPhone 16 Pro Max",
    "brand": "Apple",
    "group": "iphone-16",
    "collection": "iPhone",
    "tag": "Pro Max",
    "image": "images/catalog/iphone-16-pro-max.webp",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "iphone-16-pro",
    "name": "iPhone 16 Pro",
    "brand": "Apple",
    "group": "iphone-16",
    "collection": "iPhone",
    "tag": "Pro",
    "image": "images/catalog/iphone-16-pro.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "iphone-16-plus",
    "name": "iPhone 16 Plus",
    "brand": "Apple",
    "group": "iphone-16",
    "collection": "iPhone",
    "tag": "Plus",
    "image": "images/catalog/iphone-16-plus.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-16",
    "name": "iPhone 16",
    "brand": "Apple",
    "group": "iphone-16",
    "collection": "iPhone",
    "tag": "iPhone",
    "image": "images/catalog/iphone-16.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-16e",
    "name": "iPhone 16e",
    "brand": "Apple",
    "group": "iphone-16",
    "collection": "iPhone",
    "tag": "iPhone",
    "image": "images/catalog/iphone-16e.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-15-pro-max",
    "name": "iPhone 15 Pro Max",
    "brand": "Apple",
    "group": "iphone-15",
    "collection": "iPhone",
    "tag": "Pro Max",
    "image": "images/catalog/iphone-15-pro-max.webp",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "iphone-15-pro",
    "name": "iPhone 15 Pro",
    "brand": "Apple",
    "group": "iphone-15",
    "collection": "iPhone",
    "tag": "Pro",
    "image": "images/catalog/iphone-15-pro.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "iphone-15-plus",
    "name": "iPhone 15 Plus",
    "brand": "Apple",
    "group": "iphone-15",
    "collection": "iPhone",
    "tag": "Plus",
    "image": "images/catalog/iphone-15-plus.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-15",
    "name": "iPhone 15",
    "brand": "Apple",
    "group": "iphone-15",
    "collection": "iPhone",
    "tag": "iPhone",
    "image": "images/catalog/iphone-15.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-14-pro-max",
    "name": "iPhone 14 Pro Max",
    "brand": "Apple",
    "group": "iphone-14",
    "collection": "iPhone",
    "tag": "Pro Max",
    "image": "images/catalog/iphone-14-pro-max.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "iphone-14-pro",
    "name": "iPhone 14 Pro",
    "brand": "Apple",
    "group": "iphone-14",
    "collection": "iPhone",
    "tag": "Pro",
    "image": "images/catalog/iphone-14-pro.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "iphone-14-plus",
    "name": "iPhone 14 Plus",
    "brand": "Apple",
    "group": "iphone-14",
    "collection": "iPhone",
    "tag": "Plus",
    "image": "images/catalog/iphone-14-plus.jpg",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-14",
    "name": "iPhone 14",
    "brand": "Apple",
    "group": "iphone-14",
    "collection": "iPhone",
    "tag": "iPhone",
    "image": "images/catalog/iphone-14.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-13-pro-max",
    "name": "iPhone 13 Pro Max",
    "brand": "Apple",
    "group": "iphone-13",
    "collection": "iPhone",
    "tag": "Pro Max",
    "image": "images/catalog/iphone-13-pro-max.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "iphone-13-pro",
    "name": "iPhone 13 Pro",
    "brand": "Apple",
    "group": "iphone-13",
    "collection": "iPhone",
    "tag": "Pro",
    "image": "images/catalog/iphone-13-pro.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "iphone-13",
    "name": "iPhone 13",
    "brand": "Apple",
    "group": "iphone-13",
    "collection": "iPhone",
    "tag": "iPhone",
    "image": "images/catalog/iphone-13.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-13-mini",
    "name": "iPhone 13 mini",
    "brand": "Apple",
    "group": "iphone-13",
    "collection": "iPhone",
    "tag": "Mini",
    "image": "images/catalog/iphone-13-mini.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-12-pro-max",
    "name": "iPhone 12 Pro Max",
    "brand": "Apple",
    "group": "iphone-12",
    "collection": "iPhone",
    "tag": "Pro Max",
    "image": "images/catalog/iphone-12-pro-max.webp",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-12-pro",
    "name": "iPhone 12 Pro",
    "brand": "Apple",
    "group": "iphone-12",
    "collection": "iPhone",
    "tag": "Pro",
    "image": "images/catalog/iphone-12-pro.jpg",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "iphone-12",
    "name": "iPhone 12",
    "brand": "Apple",
    "group": "iphone-12",
    "collection": "iPhone",
    "tag": "iPhone",
    "image": "images/catalog/iphone-12.jpg",
    "description": "Storage options to enquire about: 64GB, 128GB. Confirm condition and current availability.",
    "storage": [
      "64GB",
      "128GB"
    ]
  },
  {
    "id": "iphone-12-mini",
    "name": "iPhone 12 mini",
    "brand": "Apple",
    "group": "iphone-12",
    "collection": "iPhone",
    "tag": "Mini",
    "image": "https://media.ldlc.com/r1600/ld/products/00/05/94/22/LD0005942266.jpg",
    "description": "Compact 5.4-inch OLED display. Ask about 64GB, 128GB or 256GB storage, condition and current availability.",
    "storage": [
      "64GB",
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "iphone-11-pro-max",
    "name": "iPhone 11 Pro Max",
    "brand": "Apple",
    "group": "iphone-11",
    "collection": "iPhone",
    "tag": "Pro Max",
    "image": "images/catalog/iphone-11-pro-max.jpg",
    "description": "Storage options to enquire about: 64GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "64GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "iphone-11-pro",
    "name": "iPhone 11 Pro",
    "brand": "Apple",
    "group": "iphone-11",
    "collection": "iPhone",
    "tag": "Pro",
    "image": "images/catalog/iphone-11-pro.webp",
    "description": "Storage options to enquire about: 256GB. Confirm condition and current availability.",
    "storage": [
      "256GB"
    ]
  },
  {
    "id": "iphone-11",
    "name": "iPhone 11",
    "brand": "Apple",
    "group": "iphone-11",
    "collection": "iPhone",
    "tag": "iPhone",
    "image": "images/catalog/iphone-11.jpg",
    "description": "Storage options to enquire about: 64GB, 128GB. Confirm condition and current availability.",
    "storage": [
      "64GB",
      "128GB"
    ]
  },
  {
    "id": "pixel-11-pro-xl",
    "name": "Google Pixel 11 Pro XL",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pro",
    "image": "https://www.trippodo.com/1509193-large_default/google-pixel-11-pro-xl-256gb-verde-chiaro-fog.jpg",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "fallback": [
      "https://image.vandenborre.be/WEB/images/products/superzoom/google_pixel-11-pro-xl-512gb-obs_7604904_1.jpg",
      "https://med.csmobiles.com/1869046-product_main/google-pixel-11-pro-xl-5g-dual-sim-12gb-ram-256gb-canyon.jpg"
    ],
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "pixel-11-pro",
    "name": "Google Pixel 11 Pro",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pro",
    "image": "images/catalog/pixel-11-pro.jpg",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "pixel-11",
    "name": "Google Pixel 11",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "https://img.pccomponentes.com/articles/1117/11170492/1892-google-pixel-11-5g-12gb-256gb-63-negro-73e3c110-1ded-4913-a67e-24d534224fae.jpg",
    "description": "Storage options to enquire about: 256GB. Confirm condition and current availability.",
    "fallback": [
      "https://www.trippodo.com/1509375-large_default/google-pixel-11-5g-12gb-ram-256gb-pistachio.jpg",
      "https://cdn.alza.cz/Foto/ImgGalery/Image/google-pixel-11-design-vykup.jpg"
    ],
    "storage": [
      "256GB"
    ]
  },
  {
    "id": "pixel-10-pro-xl",
    "name": "Google Pixel 10 Pro XL",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pro",
    "image": "https://ss7.vzw.com/is/image/VerizonWireless/google-pixel-10-pro-xl-moonstone-ga10425-us-ga10437-us-a?fmt=webp-alpha&hei=3840&wid=3840",
    "description": "Storage options to enquire about: 1TB, 512GB, 256GB. Confirm condition and current availability.",
    "fallback": [
      "https://smartkoshk.com/cdn/shop/files/Pixel-10-Pro-XL-Egypt-1.png?v=1776661329&width=1800",
      "https://www.videotron.com/sites/default/files/styles/cropped_small/public/image/google-pixel-10-pro-xl-pierre-de-lune-m01-face.png?itok=F7nDM89j"
    ],
    "storage": [
      "1TB",
      "512GB",
      "256GB"
    ]
  },
  {
    "id": "pixel-10-pro",
    "name": "Google Pixel 10 Pro",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pro",
    "image": "https://www.au.com/adobe/dynamicmedia/deliver/dm-aid--92d7fa66-8387-4e31-b7b4-0e006b020f58/pixel10p_moonstone_01_d92aceb2690e766f.jpg?preferwebp=true&quality=90",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "fallback": [
      "https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/193/19363/19363134.jpg",
      "https://www.techspecs.info/_next/image/?q=75&url=https%3A%2F%2Fwww.techspecs.info%2Fuploads%2FGOOGLE_PIXEL_10_PRO_5_G_61b6c2759b.png&w=828"
    ],
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "pixel-10",
    "name": "Google Pixel 10",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "https://www.bigw.com.au/medias/sys_master/images/images/hd2/hc9/137877377777694.jpg",
    "description": "Storage options to enquire about: 256GB. Confirm condition and current availability.",
    "fallback": [
      "https://assets.products-live.ao.com/Images/df7e4cf1-b603-4f46-8a5b-e5681558d345/1280x1280/6f8224df2fa7f67284ab7e682d3b7ecdad36f8e3_2.jpg",
      "https://img1.kakaku.k-img.com/images/productimage/fullscale/K0001705734.jpg"
    ],
    "storage": [
      "256GB"
    ]
  },
  {
    "id": "pixel-10a",
    "name": "Google Pixel 10a",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "https://t-mobile.scene7.com/is/image/Tmusprod/FG-Google_P10a_Lavender_T-Shot_2UP_Lockup_NO_LOGO1%3A1x1?fmt=png&fmt=png-alpha&op_usm=1.75%2C0.3%2C2%2C0&qlt=85%2C0&resMode=sharp2",
    "description": "Storage options to enquire about: 256GB, 128GB. Confirm condition and current availability.",
    "fallback": [
      "https://shop.urbanrepublic.com.my/cdn/shop/files/GooglePixel10a.002.jpg?v=1772608442&width=1445",
      "https://digitalcontent.api.tesco.com/v2/media/tescomobile/cbb83f9c-f16f-48e6-a986-f0f3d8c099d1/Google%2BP10a%2BFog%2BHERO.png?h=960&w=960"
    ],
    "storage": [
      "256GB",
      "128GB"
    ]
  },
  {
    "id": "pixel-9-pro-xl",
    "name": "Google Pixel 9 Pro XL",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pro",
    "image": "https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/181/18165/18165680.jpg",
    "description": "Enquire about storage, colours, condition and current availability.",
    "fallback": [
      "https://www.techspot.com/images/products/2024/smartphones/org/2024-08-21-product-2-j_1100.webp",
      "https://cdn.kalvo.com/uploads/img/gallery/63949-google-pixel-9-pro-xl-3.jpg"
    ]
  },
  {
    "id": "pixel-9-pro",
    "name": "Google Pixel 9 Pro",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pro",
    "image": "https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/184/18478/18478741.jpeg",
    "description": "Storage options to enquire about: 128GB. Confirm condition and current availability.",
    "fallback": [
      "https://ibrat.ru/upload/iblock/0f7/kz3r12nxjq78zbfw2q9c8h55t7lu5rfi.png",
      "https://assets.products-live.ao.com/Images/a0862a00-5fb4-4620-8152-42e1e7fb23ca/1280x1280/Google_Pixel9Pro_Rose_01.jpg"
    ],
    "storage": [
      "128GB"
    ]
  },
  {
    "id": "pixel-9",
    "name": "Google Pixel 9",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "https://assets.products-live.ao.com/Images/ea9ca8a1-b46f-4124-8a64-65faa56d0b78/1280x1280/GA05843-GB_Google_Phone_07.jpg",
    "description": "Enquire about storage, colours, condition and current availability.",
    "fallback": [
      "https://www.janado.de/cdn/shop/files/google-pixel-9-256gb-peony--5_cdd162f8-9c02-49a3-8b96-78d7ad965837.png?v=1771520483&width=1839",
      "https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/202408/01/00157063609473009_12__1200x1200.jpg"
    ]
  },
  {
    "id": "pixel-9a",
    "name": "Google Pixel 9a",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "https://s3.us-east-1.amazonaws.com/product-image-bucket-prod-us/797233-Product-0-I-638753408405013977.jpg",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ],
    "fallback": [
      "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/unnamed_4_jOSUlxw.width-800.format-webp.webp"
    ]
  },
  {
    "id": "pixel-8-pro",
    "name": "Google Pixel 8 Pro",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pro",
    "image": "https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/173/17306/17306997.jpg",
    "description": "Enquire about storage, colours, condition and current availability.",
    "fallback": [
      "https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/173/17306/17306987.jpg",
      "https://cdn.kalvo.com/uploads/img/gallery/58775-google-pixel-8-pro-4.jpg"
    ]
  },
  {
    "id": "pixel-8",
    "name": "Google Pixel 8",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/202309/29/00157063607543009_1__1200x1200.jpg",
    "description": "Storage options to enquire about: 128GB. Confirm condition and current availability.",
    "fallback": [
      "https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/173/17306/17306965.jpg",
      "https://softech.kg/image/cache/catalog/Products/Phones/Google/Pixel%208/01-800x800.jpg"
    ],
    "storage": [
      "128GB"
    ]
  },
  {
    "id": "pixel-8a",
    "name": "Google Pixel 8a",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/179/17905/17905401.jpg",
    "description": "Enquire about storage, colours, condition and current availability.",
    "fallback": [
      "https://www.proshop.se/Images/915x900/3265918_b63c29ef8e83.jpg",
      "https://mtunda.ug/cdn/shop/files/Pixel8a.jpg?v=1716032350"
    ]
  },
  {
    "id": "pixel-7-pro",
    "name": "Google Pixel 7 Pro",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pro",
    "image": "https://cdn.mos.cms.futurecdn.net/uMM49mQjeZCC7C9wzQYkpe-1200-80.jpg",
    "description": "Enquire about storage, colours, condition and current availability.",
    "fallback": [
      "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1669043087-google-pixel-7-pro-1669043068.jpg?crop=0.6666666666666666xw%3A1xh%3Bcenter%2Ctop&resize=980%3A%2A",
      "https://d1eh9yux7w8iql.cloudfront.net/product_images/924567_03af9d13-2b82-46f1-8059-3b41d38811b7.jpg"
    ]
  },
  {
    "id": "pixel-7",
    "name": "Google Pixel 7",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "https://cdn.mos.cms.futurecdn.net/9epqwAa3tPzVR5UXaGMuZi.jpg",
    "description": "Enquire about storage, colours, condition and current availability.",
    "fallback": [
      "https://cdn.lesnumeriques.com/optim/product/67/67603/064a9b68-pixel-7__1200_1200__overflow.jpeg",
      "https://www.mstechtalks.com/wp-content/uploads/2022/10/google-pixel-7-total-e1666059261827.webp"
    ]
  },
  {
    "id": "pixel-7a",
    "name": "Google Pixel 7a",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "https://shop.r10s.jp/d-plaza/cabinet/z1/p7abl-a81z1_1.jpg",
    "description": "Enquire about storage, colours, condition and current availability.",
    "fallback": [
      "https://www.telekoplus.com/repo/mobilni-telefoni/google/pixel-7a-cena/images/google-pixel-7a-2.jpg",
      "https://s.yimg.com/ny/api/res/1.2/dFgWf_gFRX_zXzPhHziLow--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTk2MA--/https%3A/media.zenfs.com/en/android_police_756/62639f3b478d80fc1a4c2894d129e417"
    ]
  },
  {
    "id": "pixel-6-pro",
    "name": "Google Pixel 6 Pro",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pro",
    "image": "https://technave.com/data/files/article/202110192322296830.jpg",
    "description": "Enquire about storage, colours, condition and current availability.",
    "fallback": [
      "https://cdn.nieuwemobiel.nl/media/google/google-pixel-6-pro-1x1-2e786d55.webp",
      "https://1pc.co.il/images/thumbs/0010058_-google-pixel-6-pro-256gb-.jpeg"
    ]
  },
  {
    "id": "pixel-6",
    "name": "Google Pixel 6",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "images/products/google-pixel-6.webp",
    "description": "Distinctive Google hardware with a clean, straightforward experience."
  },
  {
    "id": "pixel-6a",
    "name": "Google Pixel 6a",
    "brand": "Google",
    "group": "pixel",
    "collection": "Pixel",
    "tag": "Pixel",
    "image": "images/products/google-pixel-6a.webp",
    "description": "A compact Pixel option for smart everyday photography and Android."
  },
  {
    "id": "pixel-10-pro-fold",
    "name": "Google Pixel 10 Pro Fold",
    "brand": "Google",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://www.jbhifi.com.au/cdn/shop/files/816907-Product-0-I-638888218208153559.jpg?v=1775015995",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "fallback": [
      "https://www.dateks.lv/images/pic/2400/2400/034/2168.jpg",
      "https://gizmodo.com/app/uploads/2026/07/Google-Pixel-10-Pro-Fold-1280x853.jpg"
    ],
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "pixel-9-pro-fold",
    "name": "Google Pixel 9 Pro Fold",
    "brand": "Google",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "images/products/google-pixel-9-pro-fold.jpg",
    "description": "Storage options to enquire about: 512GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "512GB",
      "256GB"
    ]
  },
  {
    "id": "pixel-fold",
    "name": "Google Pixel Fold",
    "brand": "Google",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://product-media.cdn.t1.com/product-channel/315932/2026/3/24/84438ef32fc4014d9f9485451dc75e63.jpg",
    "description": "Enquire about storage, colours, condition and current availability.",
    "fallback": [
      "https://cdn.shopify.com/s/files/1/0732/4919/4181/files/Google-Pixel-Fold-256-Obsidian-main-techable.jpg?v=1771897014&width=1500",
      "https://storage.micromagma.ma/micromagma/19633ce92a00a632ebf2fdca6a57cbbd.jpg"
    ]
  },
  {
    "id": "galaxy-s26-ultra",
    "name": "Samsung Galaxy S26 Ultra",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Ultra",
    "tag": "Ultra",
    "image": "images/catalog/galaxy-s26-ultra.jpg",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "galaxy-s26-plus",
    "name": "Samsung Galaxy S26+",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Plus",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-s947bzviafb/gallery/africa-en-galaxy-s26-plus-s947-sm-s947bzviafb-551435931?$1164_776_PNG$",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-s26",
    "name": "Samsung Galaxy S26",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-s942bzkoafb/gallery/africa-en-galaxy-s26-s942-583429-sm-s942bzkoafb-551436925?$1164_776_PNG$",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-s26-fe",
    "name": "Samsung Galaxy S26 FE",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-s741blguafb/gallery/africa-en-galaxy-s26-fe-sm-s741-sm-s741blguafb-554426374?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s25-ultra",
    "name": "Samsung Galaxy S25 Ultra",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Ultra",
    "tag": "Ultra",
    "image": "images/products/samsung-galaxy-s25-ultra-5g.jpeg",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "galaxy-s25-plus",
    "name": "Samsung Galaxy S25+",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Plus",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/2501/gallery/africa-en-galaxy-s25-s936-sm-s936bdbiafb-544654458?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-s25",
    "name": "Samsung Galaxy S25",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/2501/gallery/africa-en-galaxy-s25-s931-sm-s931bdbiafb-544674843?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 256GB, 128GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "128GB"
    ]
  },
  {
    "id": "galaxy-s25-edge",
    "name": "Samsung Galaxy S25 Edge",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://cdn.cimri.io/image/1000x1000/samsung-galaxy-s25-edge-512gb-12gb-ram_955488267.jpg",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "fallback": [
      "https://shop.samsung.com/ie/images/products/30158/36118/2000x2000/SM-S937BLBGEUB.webp",
      "https://static01.galaxus.com/productimages/6/7/9/0/2/1/7/3/6/5/3/0/9/4/2/2/0196ab29-c9d9-71d3-ac81-0ed988307c00_sea.jpeg"
    ],
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-s25-fe",
    "name": "Samsung Galaxy S25 FE",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-s731blbuafa/gallery/africa-en-galaxy-s25-fe-sm-s731-sm-s731blbuafa-548976740?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s24-ultra",
    "name": "Samsung Galaxy S24 Ultra",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Ultra",
    "tag": "Ultra",
    "image": "images/products/samsung-galaxy-s24-ultra-5g.jpeg",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-s24-plus",
    "name": "Samsung Galaxy S24+",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Plus",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-s926bzacafb/gallery/africa-en-galaxy-s24-plus-490682-sm-s926bzacafb-539859473?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-s24",
    "name": "Samsung Galaxy S24",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-s921bzabafb/gallery/africa-en-galaxy-s24-490613-sm-s921bzabafb-539859214?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s24-fe",
    "name": "Samsung Galaxy S24 FE",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-s721blbbafb/gallery/africa-en-galaxy-s24-fe-s721-525643-sm-s721blbbafb-543851962?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s23-ultra",
    "name": "Samsung Galaxy S23 Ultra",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Ultra",
    "tag": "Ultra",
    "image": "images/products/samsung-galaxy-s23-ultra-5g.jpeg",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-s23-plus",
    "name": "Samsung Galaxy S23+",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Plus",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-s916bzkbafa/gallery/africa-en-galaxy-s23-s916-446693-sm-s916bzkbafa-535213936?$1164_776_PNG$",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-s23",
    "name": "Samsung Galaxy S23",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "images/products/samsung-galaxy-s23-5g.jpeg",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-s23-fe",
    "name": "Samsung Galaxy S23 FE",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-s711bzacafa/gallery/africa-en-galaxy-s23-fe-s711-sm-s711bzacafa-538424118?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s22-ultra",
    "name": "Samsung Galaxy S22 Ultra",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Ultra",
    "tag": "Ultra",
    "image": "images/products/samsung-galaxy-s22-ultra.jpeg",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-s22-plus",
    "name": "Samsung Galaxy S22+",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Plus",
    "image": "images/products/samsung-galaxy-s22-plus-5g.jpeg",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s22",
    "name": "Samsung Galaxy S22",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "images/catalog/galaxy-s22.jpg",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s21-ultra",
    "name": "Samsung Galaxy S21 Ultra",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Ultra",
    "tag": "Ultra",
    "image": "images/catalog/galaxy-s21-ultra.jpg",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s21-plus",
    "name": "Samsung Galaxy S21+",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Plus",
    "image": "images/catalog/galaxy-s21-plus.jpg",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s21",
    "name": "Samsung Galaxy S21",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "images/catalog/galaxy-s21.jpg",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s21-fe",
    "name": "Samsung Galaxy S21 FE",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "images/catalog/galaxy-s21-fe.jpg",
    "description": "Enquire about storage, colours, condition and current availability."
  },
  {
    "id": "galaxy-s20-ultra",
    "name": "Samsung Galaxy S20 Ultra",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Ultra",
    "tag": "Ultra",
    "image": "images/catalog/galaxy-s20-ultra.jpg",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-s20-plus",
    "name": "Samsung Galaxy S20+",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Plus",
    "image": "images/catalog/galaxy-s20-plus.jpg",
    "description": "Enquire about storage, colours, condition and current availability."
  },
  {
    "id": "galaxy-s20",
    "name": "Samsung Galaxy S20",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "images/catalog/galaxy-s20.jpg",
    "description": "Enquire about storage, colours, condition and current availability."
  },
  {
    "id": "galaxy-s20-fe",
    "name": "Samsung Galaxy S20 FE",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "images/catalog/galaxy-s20-fe.jpg",
    "description": "Enquire about storage, colours, condition and current availability."
  },
  {
    "id": "galaxy-note-20-ultra",
    "name": "Samsung Galaxy Note 20 Ultra",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Ultra",
    "tag": "Ultra",
    "image": "images/catalog/galaxy-note-20-ultra.jpg",
    "description": "Storage options to enquire about: 256GB. Confirm condition and current availability.",
    "storage": [
      "256GB"
    ]
  },
  {
    "id": "galaxy-note-20",
    "name": "Samsung Galaxy Note 20",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "images/catalog/galaxy-note-20.jpg",
    "description": "Storage options to enquire about: 256GB. Confirm condition and current availability.",
    "storage": [
      "256GB"
    ]
  },
  {
    "id": "galaxy-note-10-plus",
    "name": "Samsung Galaxy Note 10+",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Plus",
    "image": "images/catalog/galaxy-note-10-plus.jpg",
    "description": "Enquire about storage, colours, condition and current availability."
  },
  {
    "id": "galaxy-s10-plus",
    "name": "Samsung Galaxy S10+",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Plus",
    "image": "images/catalog/galaxy-s10-plus.jpg",
    "description": "A proven Galaxy classic for essential apps, calls and content."
  },
  {
    "id": "galaxy-s10",
    "name": "Samsung Galaxy S10",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "images/catalog/galaxy-s10.jpg",
    "description": "A familiar premium Samsung design at a more accessible level."
  },
  {
    "id": "galaxy-s10e",
    "name": "Samsung Galaxy S10e",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "images/catalog/galaxy-s10e.jpg",
    "description": "Enquire about storage, colours, condition and current availability."
  },
  {
    "id": "galaxy-a57",
    "name": "Samsung Galaxy A57 5G",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-a576bzvmafb/gallery/africa-en-galaxy-a57-5g-sm-a576-586275-sm-a576bzvmafb-551884856?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-a37",
    "name": "Samsung Galaxy A37 5G",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-a376bdgmafb/gallery/africa-en-galaxy-a37-5g-sm-a376-586305-sm-a376bdgmafb-551890377?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-a27",
    "name": "Samsung Galaxy A27 5G",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://api.samsungmobilepress.com/api/v1/file/5A9853353E52E9FDFE0F65DBFBAB9005BF2563171E7FE79FA5962EFCD62AF639693B07683843E6F413A6B20DB0C9FAA0F6B6268FBECE2317A0F3BB8B751A9E13207AFA1111770E3BA5E8FE4B7D6A9758CF252783BF2EFC7B45E67F86588265ED9A75DD554A6CB099680368E7D7085526C342EF558C976C68AF1BF110A7ACB2B541C542B92DA90CA75220761063A5BD5A",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-a56",
    "name": "Samsung Galaxy A56 5G",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-a566bzgvafb/gallery/africa-en-galaxy-a56-5g-sm-a566-sm-a566bzgvafb-545398694?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-a36",
    "name": "Samsung Galaxy A36 5G",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-a366bzapafb/gallery/africa-en-galaxy-a36-5g-sm-a366-sm-a366bzapafb-545425991?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-a26",
    "name": "Samsung Galaxy A26 5G",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-a266bzkjafb/gallery/africa-en-galaxy-a26-5g-sm-a266-sm-a266bzkjafb-545357258?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-a17",
    "name": "Samsung Galaxy A17 5G",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-a175fzknafb/gallery/africa-en-galaxy-a17-sm-a175-sm-a175fzknafb-549054038?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-a16",
    "name": "Samsung Galaxy A16 5G",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-a165fzkiafb/gallery/africa-en-galaxy-a16-sm-a165-sm-a165fzkiafb-544252058?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-a07",
    "name": "Samsung Galaxy A07",
    "brand": "Samsung",
    "group": "samsung",
    "collection": "Galaxy",
    "tag": "Galaxy",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-a075fzgdafb/gallery/africa-en-galaxy-a07-sm-a075-sm-a075fzgdafb-548533410?$1164_776_PNG$",
    "description": "Storage options to enquire about: 64GB, 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "64GB",
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-z-fold-8-ultra",
    "name": "Samsung Galaxy Z Fold8 Ultra",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/latin_en/f2607/gallery/latin-en-galaxy-z-fold8-ultra-f976-sm-f976bzvlgto-553719454?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "galaxy-z-fold-8",
    "name": "Samsung Galaxy Z Fold8",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-f971bzwiafb/gallery/africa-en-galaxy-z-fold8-f971-599045-sm-f971bzwiafb-554063980?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "galaxy-z-trifold",
    "name": "Samsung Galaxy Z TriFold",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://img.global.news.samsung.com/global/wp-content/uploads/2025/12/02152709/Samsung-Mobile-Galaxy-Z-TriFold-Next-in-Mobile-Evolution_dl4.jpg",
    "description": "Storage options to enquire about: 512GB. Confirm condition and current availability.",
    "fallback": [
      "https://cdn.mos.cms.futurecdn.net/jz4AeFqn4hhBcG8fCmypuQ.jpg",
      "https://images.samsung.com/is/image/samsung/assets/ae_ar/smartphones/galaxy-z-trifold/KV_PC_1600x864.jpg?imbypass=true"
    ],
    "storage": [
      "512GB"
    ]
  },
  {
    "id": "galaxy-z-fold-7",
    "name": "Samsung Galaxy Z Fold7",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "images/products/samsung-galaxy-z-fold-7.jpeg",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "galaxy-z-fold-6",
    "name": "Samsung Galaxy Z Fold6",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "images/products/samsung-galaxy-z-fold-6.jpeg",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "galaxy-z-fold-5",
    "name": "Samsung Galaxy Z Fold5",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "images/products/samsung-galaxy-z-fold-5.jpeg",
    "description": "Storage options to enquire about: 256GB, 512GB, 1TB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB",
      "1TB"
    ]
  },
  {
    "id": "galaxy-z-fold-4",
    "name": "Samsung Galaxy Z Fold4",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://api.samsungmobilepress.com/api/v1/file/BCD3E905A12306A2526920B4D7EDB208A979DB69AD23D55DFDDE207118211AA34547C70B809E1BE459D56E7A71630FAECFE0CA5308A7E0C4BECA2A06B6A32477035716AD8D162CDF3AA71711C53B6534AE2089CA84CA01224D6B7486A5AE98DC4F39B0A163898791A6E71D25677D41187C999BD0B49BE9639D27ADA6EBF3626D21218C752C8B794849893E348951BF4C",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-z-fold-3",
    "name": "Samsung Galaxy Z Fold3",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/levant/2108/gallery/levant-galaxy-z-fold3-f926-5g-sm-f926bzgdmea-477353599?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-z-flip-8",
    "name": "Samsung Galaxy Z Flip8",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/ie/f2607/gallery/ie-galaxy-zflip8-f776-599767-sm-f776bligeub-553803080?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-z-flip-7",
    "name": "Samsung Galaxy Z Flip7",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-f766bdbaafb/gallery/africa-en-galaxy-zflip7-f766-554177-sm-f766bdbaafb-548316804?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-z-flip-7-fe",
    "name": "Samsung Galaxy Z Flip7 FE",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-f761bzwaafb/gallery/africa-en-galaxy-z-flip7-fe-f761-554377-sm-f761bzwaafb-548070664?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "galaxy-z-flip-6",
    "name": "Samsung Galaxy Z Flip6",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-f741bzseafb/gallery/africa-en-galaxy-zflip6-f741-513164-sm-f741bzseafb-542774729?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-z-flip-5",
    "name": "Samsung Galaxy Z Flip5",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/africa_en/sm-f731blgeafb/gallery/africa-en-galaxy-z-flip5-f731-467794-sm-f731blgeafb-538007135?$Q90_684_547_JPG$",
    "description": "Storage options to enquire about: 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-z-flip-4",
    "name": "Samsung Galaxy Z Flip4",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "images/products/samsung-galaxy-z-flip-4.jpeg",
    "description": "Storage options to enquire about: 128GB, 256GB, 512GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB",
      "512GB"
    ]
  },
  {
    "id": "galaxy-z-flip-3",
    "name": "Samsung Galaxy Z Flip3",
    "brand": "Samsung",
    "group": "foldables",
    "collection": "Foldable",
    "tag": "Foldable",
    "image": "https://images.samsung.com/is/image/samsung/p6pim/uk/2108/gallery/uk-galaxy-z-flip3-f711-5g-sm-f711bzkaeua-477356139?$1164_776_PNG$",
    "description": "Storage options to enquire about: 128GB, 256GB. Confirm condition and current availability.",
    "storage": [
      "128GB",
      "256GB"
    ]
  },
  {
    "id": "iphone-xs-max",
    "name": "iPhone XS Max",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Classic Max",
    "image": "images/classic/iphone-xs-max.jpg",
    "description": "A large-screen classic iPhone with a premium stainless-steel design.",
    "group": "classics"
  },
  {
    "id": "iphone-xs",
    "name": "iPhone XS",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Classic",
    "image": "images/classic/iphone-xs.jpg",
    "description": "A compact premium classic for everyday Apple essentials.",
    "group": "classics"
  },
  {
    "id": "iphone-xr",
    "name": "iPhone XR",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Popular",
    "image": "images/classic/iphone-xr.jpg",
    "description": "A colourful, practical iPhone option with a roomy display.",
    "group": "classics"
  },
  {
    "id": "iphone-x",
    "name": "iPhone X",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Classic",
    "image": "images/classic/iphone-x.png",
    "description": "The classic all-screen iPhone design for essential daily use.",
    "group": "classics"
  },
  {
    "id": "iphone-8-plus",
    "name": "iPhone 8 Plus",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Plus",
    "image": "images/classic/iphone-8-plus.png",
    "description": "A larger classic iPhone with a familiar home-button experience.",
    "group": "classics"
  },
  {
    "id": "iphone-8",
    "name": "iPhone 8",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Compact",
    "image": "images/classic/iphone-8.png",
    "description": "A compact glass-back iPhone for calls, apps and daily essentials.",
    "group": "classics"
  },
  {
    "id": "iphone-7-plus",
    "name": "iPhone 7 Plus",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Plus",
    "image": "images/classic/iphone-7-plus.png",
    "description": "A large classic iPhone option with a dual-camera design.",
    "group": "classics"
  },
  {
    "id": "iphone-7",
    "name": "iPhone 7",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Classic",
    "image": "images/classic/iphone-7.png",
    "description": "A familiar compact iPhone for basic everyday use.",
    "group": "classics"
  },
  {
    "id": "iphone-6s-plus",
    "name": "iPhone 6s Plus",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Plus",
    "image": "images/classic/iphone-6s-plus.png",
    "description": "A larger home-button iPhone for simple daily tasks.",
    "group": "classics"
  },
  {
    "id": "iphone-6s",
    "name": "iPhone 6s",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Classic",
    "image": "images/classic/iphone-6s.png",
    "description": "A compact classic iPhone for calls and essential applications.",
    "group": "classics"
  },
  {
    "id": "iphone-6-plus",
    "name": "iPhone 6 Plus",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Plus",
    "image": "images/classic/iphone-6-plus.png",
    "description": "A large-screen early-generation iPhone for basic use.",
    "group": "classics"
  },
  {
    "id": "iphone-6",
    "name": "iPhone 6",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "Classic",
    "image": "images/classic/iphone-6.png",
    "description": "An early-generation compact iPhone offered subject to availability.",
    "group": "classics"
  },
  {
    "id": "iphone-se-3rd-generation",
    "name": "iPhone SE (3rd Generation)",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "SE",
    "image": "images/classic/iphone-se-3.png",
    "description": "A compact home-button iPhone with newer-generation performance.",
    "group": "classics"
  },
  {
    "id": "iphone-se-2nd-generation",
    "name": "iPhone SE (2nd Generation)",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "SE",
    "image": "images/classic/iphone-se-2.png",
    "description": "A compact and familiar iPhone design for practical everyday use.",
    "group": "classics"
  },
  {
    "id": "iphone-se-1st-generation",
    "name": "iPhone SE (1st Generation)",
    "brand": "Apple",
    "collection": "iPhone",
    "tag": "SE",
    "image": "images/classic/iphone-se-1.png",
    "description": "The original compact SE model, available subject to current stock.",
    "group": "classics"
  }
];
const groups = [{"id":"iphone-18","label":"iPhone 18 series","description":"Explore flagship options"},{"id":"iphone-17","label":"iPhone 17 series","description":"Every model in the lineup"},{"id":"iphone-16","label":"iPhone 16 series","description":"From 16e to Pro Max"},{"id":"iphone-15","label":"iPhone 15 series","description":"Standard, Plus and Pro"},{"id":"iphone-14","label":"iPhone 14 series","description":"All four models"},{"id":"iphone-13","label":"iPhone 13 series","description":"Mini to Pro Max"},{"id":"iphone-12","label":"iPhone 12 series","description":"Mini to Pro Max"},{"id":"iphone-11","label":"iPhone 11 series","description":"11, Pro and Pro Max"},{"id":"pixel","label":"Google Pixel","description":"Pixel 6 to 11 · everyday to Pro"},{"id":"samsung","label":"Samsung Galaxy","description":"Galaxy S, A and Note ranges"},{"id":"foldables","label":"Foldables","description":"Samsung Z Fold, Z Flip and Pixel Fold"},{"id":"classics","label":"Classic iPhones & SE","description":"Classic models and SE"}];
const state={filter:'All',query:''};
const grid=document.querySelector('#productGrid'), tabs=document.querySelector('#filterTabs'), search=document.querySelector('#searchInput'), count=document.querySelector('#resultsCount'), dialog=document.querySelector('#productDialog');
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const whatsappUrl=name=>'https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent("Hello IVYN Communications, I am interested in the "+name+". Please confirm today's price, condition, storage and colours.");
function imageFallback(img,p){if(!p)return;let index=0;const candidates=p.fallback||[];img.addEventListener('error',()=>{if(index<candidates.length)img.src=candidates[index++];else{img.classList.add('image-unavailable');img.alt=p.name+' — photo unavailable';} });}
function matches(p){let q=state.query.trim().toLowerCase();let f=state.filter;return (f==='All'||(f==='Foldable'?p.group==='foldables':p.brand===f))&&(!q||[p.name,p.brand,p.collection,p.group,(p.storage||[]).join(' ')].join(' ').toLowerCase().includes(q));}
function productCard(p){return '<article class="product-card"><button class="product-open" type="button" data-product-id="'+escapeHTML(p.id)+'" aria-label="View '+escapeHTML(p.name)+' details"><div class="product-media"><img src="'+escapeHTML(p.image)+'" alt="'+escapeHTML(p.name)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer"><span class="product-tag">'+escapeHTML(p.tag)+'</span></div><div class="product-body"><p class="product-brand">'+escapeHTML(p.brand)+'</p><h3>'+escapeHTML(p.name)+'</h3><p class="storage-line">'+escapeHTML(p.storage?.slice(0,4).join(' · ')||'Ask about storage & condition')+'</p><div class="product-footer"><span>Confirm price</span><span class="product-arrow" aria-hidden="true">↗</span></div></div></button></article>';}
function render(){let matchesList=products.filter(matches);count.textContent=matchesList.length+' device'+(matchesList.length===1?'':'s')+' to explore';grid.innerHTML=groups.map(g=>{let entries=matchesList.filter(p=>p.group===g.id);if(!entries.length)return '';return '<section class="catalog-group" id="range-'+g.id+'" aria-labelledby="title-'+g.id+'"><div class="range-header"><div><p class="range-label">'+escapeHTML(g.description)+'</p><h3 id="title-'+g.id+'">'+escapeHTML(g.label)+'</h3></div><span class="range-count">'+entries.length+' models</span></div><div class="product-grid">'+entries.map(productCard).join('')+'</div></section>'}).join('')||'<p class="empty-state">No matching models. Try a different search or contact our sales team.</p>';grid.querySelectorAll('.product-open').forEach(b=>{const p=products.find(x=>x.id===b.dataset.productId);imageFallback(b.querySelector('img'),p);b.addEventListener('click',()=>openProduct(p));});}
function setFilter(f){state.filter=f;tabs.querySelectorAll('.filter').forEach(b=>{let active=b.dataset.filter===f;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});render();}
function openProduct(p){if(!p)return;const img=document.querySelector('#dialogImage');const fresh=img.cloneNode(false);fresh.src=p.image;fresh.alt=p.name;fresh.referrerPolicy='no-referrer';img.replaceWith(fresh);imageFallback(fresh,p);document.querySelector('#dialogBrand').textContent=p.brand+' · '+p.collection;document.querySelector('#dialogTitle').textContent=p.name;document.querySelector('#dialogDescription').textContent=p.description;document.querySelector('#dialogWhatsApp').href=whatsappUrl(p.name);dialog.showModal();document.body.style.overflow='hidden';}
function closeProduct(){dialog.close();document.body.style.overflow='';}
tabs.addEventListener('click',e=>{let b=e.target.closest('.filter');if(b)setFilter(b.dataset.filter)});
search.addEventListener('input',()=>{state.query=search.value;render()});
document.querySelectorAll('[data-series]').forEach(b=>b.addEventListener('click',()=>{state.query='';search.value='';setFilter('All');document.querySelector('#range-'+b.dataset.series)?.scrollIntoView({behavior:'smooth',block:'start'});}));
document.querySelectorAll('[data-collection], [data-brand]').forEach(b=>b.addEventListener('click',()=>{state.query='';search.value='';setFilter(b.dataset.collection||b.dataset.brand);document.querySelector('#shop').scrollIntoView({behavior:'smooth'});}));
const menuToggle=document.querySelector('.menu-toggle'),navMenu=document.querySelector('#navMenu');
menuToggle.addEventListener('click',()=>{let open=navMenu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');document.body.classList.toggle('menu-open',open)});
navMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navMenu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}));
document.querySelector('.dialog-close').addEventListener('click',closeProduct);dialog.addEventListener('click',e=>{if(e.target===dialog)closeProduct()});dialog.addEventListener('close',()=>document.body.style.overflow='');document.querySelector('#year').textContent=new Date().getFullYear();setFilter('All');
