import React from 'react'
import home1 from '../assets/Слайдер (1).png'
import home2 from '../assets/Иконка.png'
import home3 from '../assets/Иконка (1).png'
import home4 from '../assets/Иконка (2).png'
import home5 from '../assets/Иконка (3).png'
import home6 from '../assets/фон.png'
import home7 from '../assets/foen.png'
import Home1 from '../assets/Создание-3D-макета 1.png'
import Home2 from '../assets/Слайдер (2).png'
import iimg4 from '../assets/Group (4).png'
import iimg2 from '../assets/Rectangle 213.png'
import iimg3 from '../assets/66f1cfb0b71b7c5c1475f03e0f3229a6170fe45a.png'
import ka1 from '../assets/ka.png'
import homee from '../assets/homee.png'
import last from '../assets/last.png'


const Home = () => {
  return (
    <div>
      <div className="bg-[#FFFBF6] pb-[150px] flex flex-col items-center text-center 
  gap-[30px] py-[30px] md:py-[40px] md:flex-row md:text-start  md:pb-[150px]">

  <div className="px-[20px] md:px-[60px] lg:px-[100px]">
    <h1 className="text-[28px] md:text-[34px] lg:text-[38px] font-bold">
      Производим и устанавливаем <br />
      строения разных видов <br />
      в Украине
    </h1>

    <p className="text-[16px] md:text-[18px] text-[#2B2A28] mt-[10px]">
      Индивидуально под ваш запрос построим дом, ресторан, баню, беседку,
      мангал или любую другую постройку
    </p>

    <div className="flex items-center justify-center gap-[20px] md:items-start md:justify-start">
      <button className="bg-[#F39C32] text-white font-bold px-[24px] py-[10px] rounded-[8px] mt-[10px]">
        Перейти в каталог домов
      </button>
    </div>
  </div>

  <img src={home1} alt="" />
</div>

      <div className='bg-white p-[30px] w-[90%] m-auto mt-[-80px] rounded-2xl sm:w-[80%]'>
  <h1 className='font-bold text-center sm:text-left text-[24px] sm:text-[35px]'>Почему выбирают нас:</h1>
  <div className='flex flex-col gap-[40px] items-center py-[50px] sm:flex-row sm:justify-between sm:items-start'>
    <div className='flex flex-col items-center sm:items-start text-center sm:text-left'>
      <img className='w-[70px] mb-[20px]' src={home2} alt="" />
      <h2 className='font-bold'>Эксклюзивный дизайн</h2>
      <p className='text-[gray]'>не имеющий аналогов <br /> в Украине</p>
    </div>
    <div className='flex flex-col items-center sm:items-start text-center sm:text-left'>
      <img className='w-[70px] mb-[20px]' src={home3} alt="" />
      <h2 className='font-bold'>Разработка модели</h2>
      <p className='text-[gray]'>индивидуальной с помощью 3D-визуализации <br /> в нашем приложении</p>
    </div>
    <div className='flex flex-col items-center sm:items-start text-center sm:text-left'>
      <img className='w-[70px] mb-[20px]' src={home4} alt="" />
      <h2 className='font-bold'>Сертификаты качества</h2>
      <p className='text-[gray]'>подтверждают наши материалы и комплектующие</p>
    </div>
    <div className='flex flex-col items-center sm:items-start text-center sm:text-left'>
      <img className='w-[70px] mb-[20px]' src={home5} alt="" />
      <h2 className='font-bold'>Работа под ключ</h2>
      <p className='text-[gray]'>в среднем за Х дней от установки фундамента до сдачи объекта в эксплуатацию</p>
    </div>
  </div>
</div>
      <div>
        <img className='hidden sm:block sm:w-[1300px] sm:m-auto ml-[200px]' src={home6} alt="" />
        <div className=' flex flex-col pb-[400px]  sm:flex-row sm:gap-[30px] sm:relative sm:top-[-600px] sm:px-[100px]'>
        <div className='sm:w-fit rounded-2xl bg-white shadow-2xl p-[10px] sm:flex sm:flex-col items-center'>
          <img src={home7} alt="" />
          <h1 className='text-[30px]'>Жилое</h1>
          <p>Раздел с домами, дачами, коттеджами, <br /> виллами, усадьбами и особняками</p>
          <p className='text-[#CB8734] font-bold'>Ознакомиться с проектами</p>
        </div>
        <div className='w-fit rounded-2xl bg-white shadow-2xl p-[10px] flex flex-col items-center'>
          <img src={home7} alt="" />
          <h1 className='text-[30px]'>Коммерческое</h1>
          <p>Раздел с домами, дачами, коттеджами, <br /> виллами, усадьбами и особняками</p>
          <p className='text-[#CB8734] font-bold'>Ознакомиться с проектами</p>
        </div>
        </div>
        </div> 
        <div className='hidden sm:px-[100px] sm:block'>
        <div className='sm:w-fit relative top-[-980px]  rounded-2xl bg-white shadow-2xl p-[10px] flex  items-center'>
          <div>
          <h1 className='text-[30px]'>Коммерческое</h1>
          <p>Раздел с домами, дачами, коттеджами, <br /> виллами, усадьбами и особняками</p>
          <p className='text-[#CB8734] font-bold'>Ознакомиться с проектами</p>
          </div>
          <img src={home7} alt="" />
        </div>
        </div>
        <div className='bg-[#FFFBF6] mt-[-900px]'>
          <section className=" py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16">
          Из чего состоят наши<br />строения?
        </h2>
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          <div className="bg-white rounded-3xl shadow-lg mx:mt-[300px] overflow-hidden">
            <div className=" flex-col items-center justify-center gap-8 p-10 sm:flex-row  ">
              <div>
                <h3 className="text-2xl font-bold mb-4">Создание 3D-макета</h3>
                <p className="text-gray-600 ">
                  Это визуализация строения через экран гаджета. Макет создается индивидуально для клиента. Приемка этапа 3D-визуализации — 
                  учесть все детали и разработать проект, конечный вид проекта и 
                  ориентировочную цену в разрезе, используя актуальные материалы и наполнение внутри.
                </p>
              </div>
              <img src={Home1} alt="3D-макет" className="w-44 h-40 flex" />
            </div>
            <div className="text-right pr-10 pb-6">
              <span className="text-8xl font-bold text-amber-50">01</span>
            </div>
          </div>
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            <div className="flex-col items-center justify-center gap-8 p-10 sm:flex-row  ">
              <div>
                <h3 className="text-2xl font-bold mb-4">Взятие замеров и создание фундамента</h3>
                <p className="text-gray-600 ">
                  Мы выезжаем на объект, обсуждаем задачу, вымеряем поверхность 
                  клиента и берем замеры. Строим несущую конструкцию, которая 
                  выдерживает нагрузку от здания и погодных условий. Профессионально 
                  используем деревянный уровень и качественные материалы, чтобы 
                  фундамент получился максимально крепким и ровным.
                </p>
              </div>
              <img src={Home1} alt="Замеры" className="w-44 h-40 flex" />
            </div>
            <div className="text-right pr-10 pb-6">
              <span className="text-8xl font-bold text-amber-50">02</span>
            </div>
          </div>
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            <div className="flex-col items-center justify-center gap-8 p-10 sm:flex-row  ">
              <div>
                <h3 className="text-2xl font-bold mb-4">Производство конструкции</h3>
                <p className="text-gray-600 ">
                  На одном из 4 заводов на всей территории Украины мы производим 
                  конструкцию по техническому заданию. Задание создается и 
                  согласуется с вами через прописанный договор в начале работ.
                </p>
              </div>
              <img src={Home1} alt="" className="w-44 h-40 flex" />
            </div>
            <div className="text-right pr-10 pb-6">
              <span className="text-8xl font-bold text-amber-50">03</span>
            </div>
          </div>
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            <div className="flex-col items-center justify-center gap-8 p-10 sm:flex-row  ">
              <div>
                <h3 className="text-2xl font-bold mb-4">Монтажные работы</h3>
                <p className="text-gray-600 ">
                  Выполняем полный объем работ от возведения фундамента до 
                  устройства кровли. В конечном итоге, можно будет сразу 
                  использовать строение, а не дожидаться монтажа на собственные 
                  деньги. Проводим сантехнические работы до полной сдачи проекта.
                </p>
              </div>
              <img src={Home1} alt="Монтаж" className="w-44 h-40 flex" />
            </div>
            <div className="text-right pr-10 pb-6">
              <span className="text-8xl font-bold text-amber-50">04</span>
            </div>
          </div>

        </div>
        <div className="mt-20 rounded-3xl overflow-hidden shadow-2xl">
          <img 
            src={Home2} 
            alt="" 
            className="w-full h-auto "
          />
        </div>
        <div className="mt-12 text-center">
          <button className="bg-amber-700 hover:bg-amber-800 text-white font-semibold px-10 py-5 rounded-full inline-flex items-center gap-4 text-lg transition">
            Перейти в каталог домов
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <p className="mt-4 text-gray-600">Каталог бань →</p>
        </div>

      </div>
    </section>
        </div>
        <div
                className="text-center p-[20px] mt-[100px] w-full lg:w-[1170px] mx-auto bg-no-repeat"
                style={{
                  backgroundImage: `url(${iimg2})`,
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                }}
              >
                <img src={iimg3} alt="" className="w-[405.18422842029855px] m-auto max-w-full" />
                <div
                  className="bg-white p-[20px] w-full lg:w-[570px] mx-auto rounded-[20px] relative mt-[-20px]"
                  style={{ boxShadow: '0px 0px 10px 0px #2B2A2814' }}
                >
                  <div className="flex flex-col lg:flex-row justify-center items-start gap-[10px]">
                    <img src={iimg4} alt="" className="mx-auto lg:mx-0" />
                    <div className="text-center lg:text-start">
                      <h3 className='text-[24px]'>Точилов Александр Николаевич</h3>
                      <p className='w-full lg:w-[300px] font-[300] mx-auto lg:mx-0'>
                        Цитата о компании, пару слов от самого лица компании. Цитата о компании, пару слов от самого лица компании.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap justify-center gap-8 lg:gap-[20px] px-4 mt-10">
        <div className="num text-center">
          <h1 className='text-[60px] text-[#CB8734]'>21 <span className='text-[30px]'>год</span></h1>
          <div className="w-[270px] h-[1px] bg-[#CB8734] mx-auto"></div>
          <p className='mt-[10px] font-[300] leading-[30px]'>Работаем на рынке Украины <br className="sm:hidden" />с 1998 года</p>
        </div>
        <div className="num mt-[-30px] lg:mt-[0px] text-center">
          <h1 className='text-[60px] text-[#CB8734]'>300 <span className='text-[30px]'>+</span></h1>
          <div className="w-[270px] h-[1px] bg-[#CB8734] mx-auto"></div>
          <p className='mt-[10px] font-[300] leading-[30px]'>Позиций различных строений</p>
        </div>
        <div className="num text-center">
          <h1 className='text-[60px] text-[#CB8734]'><span className='text-[30px]'>до</span> 7%</h1>
          <div className="w-[270px] h-[1px] bg-[#CB8734] mx-auto"></div>
          <p className='mt-[10px] font-[300] w-[255px] mx-auto leading-[30px]'>
            Влажность просушенного дерева, что соответствует нормативам ГОСТ
          </p>
        </div>
        <div className="num text-center">
          <h1 className='text-[60px] text-[#CB8734]'><span className='text-[30px]'>в</span> 1,5 раза</h1>
          <div className="w-[270px] h-[1px] bg-[#CB8734] mx-auto"></div>
          <p className='mt-[10px] font-[300] w-[255px] mx-auto leading-[30px]'>
            Стоимость доставки ниже рыночной
          </p>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-center gap-[20px] items-center mt-[50px] px-4">
        <button className='w-full lg:w-[280px] h-[66px] bg-[#F39C32] text-white font-[700] rounded-[4px]'>
          Перейти в каталог домов
        </button>
        <svg width="143" height="30" viewBox="0 0 143 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-36 lg:w-auto">
          <path d="M51.568 20H49.376L44.96 14.672V20H43.12V8.8H44.96V13.824L49.216 8.8H51.408L46.88 14.256L51.568 20ZM58.2503 12H59.9783V20H58.2503V18.848C57.5996 19.7547 56.6663 20.208 55.4503 20.208C54.3516 20.208 53.4129 19.8027 52.6343 18.992C51.8556 18.1707 51.4663 17.1733 51.4663 16C51.4663 14.816 51.8556 13.8187 52.6343 13.008C53.4129 12.1973 54.3516 11.792 55.4503 11.792C56.6663 11.792 57.5996 12.24 58.2503 13.136V12ZM53.9143 17.84C54.3943 18.32 54.9969 18.56 55.7223 18.56C56.4476 18.56 57.0503 18.32 57.5303 17.84C58.0103 17.3493 58.2503 16.736 58.2503 16C58.2503 15.264 58.0103 14.656 57.5303 14.176C57.0503 13.6853 56.4476 13.44 55.7223 13.44C54.9969 13.44 54.3943 13.6853 53.9143 14.176C53.4343 14.656 53.1943 15.264 53.1943 16C53.1943 16.736 53.4343 17.3493 53.9143 17.84ZM68.1044 12V13.664H65.4964V20H63.7684V13.664H61.1444V12H68.1044ZM75.2971 12H77.0251V20H75.2971V18.848C74.6465 19.7547 73.7131 20.208 72.4971 20.208C71.3985 20.208 70.4598 19.8027 69.6811 18.992C68.9025 18.1707 68.5131 17.1733 68.5131 16C68.5131 14.816 68.9025 13.8187 69.6811 13.008C70.4598 12.1973 71.3985 11.792 72.4971 11.792C73.7131 11.792 74.6465 12.24 75.2971 13.136V12ZM70.9611 17.84C71.4411 18.32 72.0438 18.56 72.7691 18.56C73.4945 18.56 74.0971 18.32 74.5771 17.84C75.0571 17.3493 75.2971 16.736 75.2971 16C75.2971 15.264 75.0571 14.656 74.5771 14.176C74.0971 13.6853 73.4945 13.44 72.7691 13.44C72.0438 13.44 71.4411 13.6853 70.9611 14.176C70.4811 14.656 70.2411 15.264 70.2411 16C70.2411 16.736 70.4811 17.3493 70.9611 17.84ZM85.7913 12V20H84.0633V13.664H81.3913V16.64C81.3913 17.9093 81.1139 18.8107 80.5593 19.344C80.0046 19.8773 79.2153 20.096 78.1913 20V18.384C78.6819 18.4693 79.0499 18.368 79.2953 18.08C79.5406 17.792 79.6633 17.2853 79.6633 16.56V12H85.7913ZM91.5809 20.208C90.4075 20.208 89.4102 19.8027 88.5889 18.992C87.7675 18.1813 87.3569 17.184 87.3569 16C87.3569 14.816 87.7675 13.8187 88.5889 13.008C89.4102 12.1973 90.4075 11.792 91.5809 11.792C92.7649 11.792 93.7622 12.1973 94.5729 13.008C95.3942 13.8187 95.8049 14.816 95.8049 16C95.8049 17.184 95.3942 18.1813 94.5729 18.992C93.7622 19.8027 92.7649 20.208 91.5809 20.208ZM89.8049 17.808C90.2849 18.288 90.8769 18.528 91.5809 18.528C92.2849 18.528 92.8769 18.288 93.3569 17.808C93.8369 17.328 94.0769 16.7253 94.0769 16C94.0769 15.2747 93.8369 14.672 93.3569 14.192C92.8769 13.712 92.2849 13.472 91.5809 13.472C90.8769 13.472 90.2849 13.712 89.8049 14.192C89.3249 14.672 89.0849 15.2747 89.0849 16C89.0849 16.7253 89.3249 17.328 89.8049 17.808ZM102.727 12V13.664H99.0954V20H97.3674V12H102.727ZM111.611 20.208C110.384 20.208 109.381 19.8133 108.603 19.024C107.835 18.224 107.451 17.2053 107.451 15.968C107.451 14.6133 107.653 13.568 108.059 12.832C108.464 12.0853 109.285 11.408 110.523 10.8C110.725 10.704 111.024 10.5653 111.419 10.384C111.824 10.2027 112.101 10.0747 112.251 10C112.4 9.91467 112.587 9.79733 112.811 9.648C113.035 9.488 113.2 9.32267 113.307 9.152C113.413 8.97067 113.499 8.75733 113.563 8.512L114.971 9.328C114.928 9.56267 114.859 9.78133 114.763 9.984C114.667 10.176 114.528 10.3573 114.347 10.528C114.165 10.6987 114.005 10.8373 113.867 10.944C113.739 11.0507 113.52 11.1787 113.211 11.328C112.901 11.4773 112.672 11.584 112.523 11.648C112.384 11.712 112.117 11.824 111.723 11.984C111.019 12.2613 110.501 12.5493 110.171 12.848C109.851 13.136 109.627 13.4987 109.499 13.936C110.139 13.2107 111.008 12.848 112.107 12.848C113.045 12.848 113.861 13.184 114.555 13.856C115.259 14.528 115.611 15.3973 115.611 16.464C115.611 17.552 115.237 18.448 114.491 19.152C113.755 19.856 112.795 20.208 111.611 20.208ZM111.595 18.592C112.267 18.592 112.816 18.3947 113.243 18C113.669 17.5947 113.883 17.0827 113.883 16.464C113.883 15.8347 113.669 15.3173 113.243 14.912C112.827 14.5067 112.283 14.304 111.611 14.304C111.013 14.304 110.475 14.496 109.995 14.88C109.515 15.2533 109.275 15.7547 109.275 16.384C109.275 17.024 109.499 17.552 109.947 17.968C110.395 18.384 110.944 18.592 111.595 18.592ZM123.313 12H125.041V20H123.313V18.848C122.662 19.7547 121.729 20.208 120.513 20.208C119.414 20.208 118.475 19.8027 117.697 18.992C116.918 18.1707 116.529 17.1733 116.529 16C116.529 14.816 116.918 13.8187 117.697 13.008C118.475 12.1973 119.414 11.792 120.513 11.792C121.729 11.792 122.662 12.24 123.313 13.136V12ZM118.977 17.84C119.457 18.32 120.059 18.56 120.785 18.56C121.51 18.56 122.113 18.32 122.593 17.84C123.073 17.3493 123.313 16.736 123.313 16C123.313 15.264 123.073 14.656 122.593 14.176C122.113 13.6853 121.51 13.44 120.785 13.44C120.059 13.44 119.457 13.6853 118.977 14.176C118.497 14.656 118.257 15.264 118.257 16C118.257 16.736 118.497 17.3493 118.977 17.84ZM132.447 12H134.175V20H132.447V16.816H128.783V20H127.055V12H128.783V15.184H132.447V12ZM139.668 14.72C140.521 14.72 141.22 14.9653 141.764 15.456C142.308 15.936 142.58 16.5707 142.58 17.36C142.58 18.1387 142.308 18.7733 141.764 19.264C141.22 19.7547 140.521 20 139.668 20H136.18V12H137.908V14.72H139.668ZM139.684 18.448C140.025 18.448 140.308 18.3467 140.532 18.144C140.767 17.9413 140.884 17.68 140.884 17.36C140.884 17.0293 140.767 16.768 140.532 16.576C140.308 16.3733 140.025 16.272 139.684 16.272H137.908V18.448H139.684Z" fill="#CB8734"/>
          <circle cx="15" cy="15" r="14.25" stroke="#CB8734" strokeWidth="1.5"/>
          <path d="M13 10L18 15L13 20" stroke="#CB8734" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      

       <div className="w-full bg-[#FFF8EF] py-12 mt-[50px]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10">
          Мы разделяем 3 вида строений
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <img
              src={ka1}
              alt=""
              className="w-full h-56 "
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-4">Жилые строения</h3>

              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Дома из профилированного бруса
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Дома из оцилендрованного бруса
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Каркасные дома
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Дома из блока
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <img
              src={ka1}
              alt=""
              className="w-full h-56 "
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-4">Коммерческие</h3>

              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Базы отдыха
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Гостиницы
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Рестораны
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Кафе
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Магазины
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <img
              src={ka1}
              alt=""
              className="w-full h-56 "
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold mb-4">Садовые и хоз</h3>

              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Деревянные бани
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Беседки
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Альтанки
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Детские игровые площадки
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Гаражи
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Деревянные детские домики
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Мангальные зоны и барбекю
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600">›</span>
                  Кухни
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
      <div className="w-full bg-white mt-[50px]">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-8">Последние статьи</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col space-y-3">
            <div className="w-full overflow-hidden rounded-xl">
              <img
                src={homee}
                alt=""
                className="w-full h-56 "
              />
            </div>
            <span className="text-sm font-semibold text-orange-500">АРХИТЕКТУРА</span>
            <h3 className="text-lg font-semibold">
              Готовый загородный дом или самостоятельное строительство?
            </h3>
            <p className="text-gray-600 text-sm">
              Купить или построить дом с нуля — неизбежный вопрос, когда возникает желание
              приобрести частную недвижимость за городом.
            </p>
          </div>
          <div className="flex flex-col space-y-3">
            <div className="w-full overflow-hidden rounded-xl">
              <img
                src={homee}
                alt=""
                className="w-full h-56 "
              />
            </div>
            <span className="text-sm font-semibold text-orange-500">АРХИТЕКТУРА</span>
            <h3 className="text-lg font-semibold">
              Авторские проекты домов — почему эксклюзив выгоднее
            </h3>
            <p className="text-gray-600 text-sm">
              Владельцу предстоит решить вопрос: купить готовый типовой вариант или заказать
              индивидуальный.
            </p>
          </div>
          <div className="flex flex-col space-y-3">
            <div className="w-full overflow-hidden rounded-xl">
              <img
                src={homee}
                alt=""
                className="w-full h-56 "
              />
            </div>
            <span className="text-sm font-semibold text-orange-500">АРХИТЕКТУРА</span>
            <h3 className="text-lg font-semibold">
              Красивые дома: 100+ фото лучших проектов
            </h3>
            <p className="text-gray-600 text-sm">
              Современная малoэтажная застройка в России представлена как типовыми
              архитектурными решениями, популярными.
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold">Заголовок текста для CEO</h2>
          <p className="text-gray-700 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="text-gray-700 text-sm">
            Aliquet nec ullamcorper sit amet risus nullam. Adipiscing elit pellentesque
            habitant morbi tristique senectus et netus.
          </p>
          <p className="text-gray-700 text-sm">
            Tempor orci eu lobortis elementum nibh tellus molestie nunc non.
          </p>
        </div>

        <div className="rounded-xl overflow-hidden">
          <img
            src={last}
            alt=""
            className="w-full h-auto "
          />
        </div>
      </div>
    </div>
    </div>
  )
}

export default Home
