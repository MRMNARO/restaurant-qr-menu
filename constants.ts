
import { Product, Category, BusinessInfo } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Başlangıçlar' },
  { id: '2', name: 'Ana Yemekler' },
  { id: '3', name: 'Tatlılar' },
  { id: '4', name: 'İçecekler' },
];

export const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Mercimek Çorbası', description: 'Geleneksel mercimek çorbası, yanında limon ve kruton ile.', price: 45.00, categoryId: '1', imageUrl: 'https://picsum.photos/seed/corba/400/300', isAvailable: true },
  { id: '2', name: 'Ezogelin Çorbası', description: 'Nane ve pul biberli, doyurucu ezogelin çorbası.', price: 50.00, categoryId: '1', imageUrl: 'https://picsum.photos/seed/ezogelin/400/300', isAvailable: false },
  { id: '3', name: 'Adana Kebap', description: 'Acılı, zırh kıyması ile hazırlanmış, közlenmiş domates ve biber eşliğinde.', price: 250.00, categoryId: '2', imageUrl: 'https://picsum.photos/seed/adana/400/300', isAvailable: true },
  { id: '4', name: 'İskender Kebap', description: 'Tereyağlı ve domates soslu, altında pide ile servis edilen döner.', price: 280.00, categoryId: '2', imageUrl: 'https://picsum.photos/seed/iskender/400/300', isAvailable: true },
  { id: '5', name: 'Kuzu Tandır', description: 'Ağır ateşte pişirilmiş, lokum gibi kuzu tandır, iç pilav ile.', price: 350.00, categoryId: '2', imageUrl: 'https://picsum.photos/seed/tandir/400/300', isAvailable: false },
  { id: '6', name: 'Künefe', description: 'Sıcak, şerbetli ve peynirli, fıstık ile süslenmiş künefe.', price: 120.00, categoryId: '3', imageUrl: 'https://picsum.photos/seed/kunefe/400/300', isAvailable: true },
  { id: '7', name: 'Sütlaç', description: 'Fırında üzeri kızarmış, geleneksel ev yapımı sütlaç.', price: 90.00, categoryId: '3', imageUrl: 'https://picsum.photos/seed/sutlac/400/300', isAvailable: true },
  { id: '8', name: 'Ayran', description: 'Ev yapımı, bol köpüklü ayran.', price: 30.00, categoryId: '4', imageUrl: 'https://picsum.photos/seed/ayran/400/300', isAvailable: true },
  { id: '9', name: 'Şalgam Suyu', description: 'Acılı veya acısız seçenekleriyle, geleneksel şalgam suyu.', price: 35.00, categoryId: '4', imageUrl: 'https://picsum.photos/seed/salgam/400/300', isAvailable: true },
];

export const INITIAL_BUSINESS_INFO: BusinessInfo = {
  name: 'Lezzet Sarayı',
  address: 'İstiklal Cad. No:123, Beyoğlu, İstanbul',
  phone: '0212 123 45 67',
  logoUrl: 'https://picsum.photos/seed/logo/200/200',
};