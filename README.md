# Barakah Budget — Landing Page

[বরকত বাজেট](https://github.com/dev-taki/barakah-budget) অ্যাপের জন্য এক-পাতার marketing/pricing landing page। Plain HTML/CSS/JS — কোনো framework বা build step নেই।

## লোকাল প্রিভিউ

কোনো build ছাড়াই `index.html` সরাসরি ব্রাউজারে খুলুন, অথবা যেকোনো static server দিয়ে:

```sh
python3 -m http.server 8000
```

তারপর `http://localhost:8000` এ যান।

## ডিপ্লয় (Netlify)

1. এই প্রজেক্ট একটা GitHub রিপোতে পুশ করুন।
2. Netlify তে "Add new site → Import an existing project" দিয়ে রিপোটা কানেক্ট করুন। Build command খালি রাখুন, publish directory `.` (এই রিপোর `netlify.toml` এ আগে থেকেই সেট করা আছে)।
3. Netlify Forms নিজে থেকেই `index.html` এর `order` ফর্মটা ডিটেক্ট করবে — ডিপ্লয়ের পর সাবমিশন Netlify dashboard এর Forms ট্যাবে আসবে।

GitHub রিপো তৈরি করা বা Netlify সাইট কানেক্ট করা — এই দুটো ধাপ প্রজেক্ট মালিকের নিজের করতে হবে, এই README শুধু নির্দেশনা দেয়।

## bKash/Nagad নাম্বার পরিবর্তন

`index.html` এর `#payment` সেকশনে `.payment-number` খুঁজে নাম্বার পাল্টে দিন; `#pricing` এর কার্ডগুলোর দাম `styles.css` ছাড়াই সরাসরি `index.html` এ টেক্সট হিসেবে আছে।
