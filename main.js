let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");

let mood = 'create';
let tmp;

// 1. حساب الإجمالي
function getTotal() {
    if (price.value != '') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = 'green';
    } else {
        total.innerHTML = '';
        total.style.background = 'red';
    }
}

// 2. جلب البيانات من LocalStorage
let datapro;
if (localStorage.product != null) {
    datapro = JSON.parse(localStorage.product);
} else {
    datapro = [];
}

// 3. زر الحفظ (الذي يقوم بالإنشاء والتعديل معاً)
// 3. زر الحفظ (الذي يقوم بالإنشاء والتعديل معاً)
submit.onclick = function () {
    let newpro = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value,
    };

    // التحقق من أن الحقول الأساسية ليست فارغة
    if (title.value != '' && price.value != '' && category.value != ''&& newpro.count < 100) {
        if (mood === 'create') {
            // إنشاء منتج جديد
            if (newpro.count > 1) {
                for (let i = 0; i < newpro.count; i++) {
                    datapro.push(newpro);
                }
            } else {
                datapro.push(newpro);
            }
        } else {
            // تعديل منتج قديم
            datapro[tmp] = newpro;
            mood = 'create';
            submit.innerHTML = 'Create';
            count.style.display = 'block';
        }
        clearData(); // مسح الحقول بعد النجاح
    }

    // حفظ وتحديث البيانات
    localStorage.setItem('product', JSON.stringify(datapro));
    showData();
};

// 4. مسح الحقول
function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

// 5. عرض البيانات في الجدول
function showData() {
    getTotal(); // لتحديث لون الإجمالي
    let table = '';
    for (let i = 0; i < datapro.length; i++) {
        table += `
        <tr>
            <td>${i + 1}</td>
            <td>${datapro[i].title}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].taxes}</td>
            <td>${datapro[i].ads}</td>
            <td>${datapro[i].discount}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
        </tr>`;
    }
    document.getElementById("tbody").innerHTML = table;

    let btnDelete = document.getElementById('deleteAll');
    if (datapro.length > 0) {
        btnDelete.innerHTML = `<button onclick="deleteAll()">Delete All (${datapro.length})</button>`;
    } else {
        btnDelete.innerHTML = '';
    }
}
showData();

// 6. حذف عنصر واحد
function deleteData(i) {
    datapro.splice(i, 1);
    localStorage.product = JSON.stringify(datapro);
    showData();
}

// 7. حذف الكل
function deleteAll() {
    localStorage.clear();
    datapro.splice(0);
    showData();
}

// 8. وضع التعديل
function updateData(i) {
    title.value = datapro[i].title;
    price.value = datapro[i].price;
    taxes.value = datapro[i].taxes;
    ads.value = datapro[i].ads;
    discount.value = datapro[i].discount;
    getTotal();
    count.style.display = 'none';
    category.value = datapro[i].category;
    submit.innerHTML = 'Update';
    mood = 'update';
    tmp = i;
    scroll({
        top: 0,
        behavior: 'smooth',
    });
}
// 9. البحث

function getSearchMood(id) {
let search = document.getElementById('search');
if(id==='searchTitle'){
    searchMood = 'title';
    search.placeholder = 'Search By Title';
}else {
    searchMood = 'category';
    search.placeholder = 'Search By Category';
}
search.focus();
console.log(searchMood);
}
// أضف هذا السطر في أعلى الملف مع المتغيرات العامة (Global Variables)
let searchMood = 'title'; 

// دالة البحث بعد التعديل
function searchData(value) {
    let table = ''; // <--- هذا هو السطر الناقص الذي يسبب الخطأ
    
    if (searchMood == 'title') {
        for (let i = 0; i < datapro.length; i++) {
            // تحويل النص لصغير (toLowerCase) يجعل البحث أفضل
            if (datapro[i].title.toLowerCase().includes(value.toLowerCase())) {
                table += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updateData(${i})" id="update">update</button></td>
                    <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                </tr>`;
            }
        }
    } else {
        // البحث عن طريق القسم (Category)
        for (let i = 0; i < datapro.length; i++) {
            if (datapro[i].category.toLowerCase().includes(value.toLowerCase())) {
                table += `
                <tr>
                    <td>${i + 1}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="updateData(${i})" id="update">update</button></td>
                    <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
                </tr>`;
            }
        }
    }
    document.getElementById("tbody").innerHTML = table;
}
    


