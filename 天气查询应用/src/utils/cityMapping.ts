const cityMap: Record<string, string> = {
  '北京': 'Beijing,CN',
  '上海': 'Shanghai,CN',
  '广州': 'Guangzhou,CN',
  '深圳': 'Shenzhen,CN',
  '杭州': 'Hangzhou,CN',
  '南京': 'Nanjing,CN',
  '成都': 'Chengdu,CN',
  '重庆': 'Chongqing,CN',
  '武汉': 'Wuhan,CN',
  '西安': "Xi'an,CN",
  '天津': 'Tianjin,CN',
  '苏州': 'Suzhou,CN',
  '郑州': 'Zhengzhou,CN',
  '长沙': 'Changsha,CN',
  '青岛': 'Qingdao,CN',
  '沈阳': 'Shenyang,CN',
  '大连': 'Dalian,CN',
  '济南': 'Jinan,CN',
  '合肥': 'Hefei,CN',
  '福州': 'Fuzhou,CN',
  '厦门': 'Xiamen,CN',
  '南宁': 'Nanning,CN',
  '昆明': 'Kunming,CN',
  '贵阳': 'Guiyang,CN',
  '南昌': 'Nanchang,CN',
  '哈尔滨': 'Harbin,CN',
  '长春': 'Changchun,CN',
  '石家庄': 'Shijiazhuang,CN',
  '太原': 'Taiyuan,CN',
  '呼和浩特': 'Hohhot,CN',
  '乌鲁木齐': 'Urumqi,CN',
  '兰州': 'Lanzhou,CN',
  '西宁': 'Xining,CN',
  '银川': 'Yinchuan,CN',
  '海口': 'Haikou,CN',
  '台北': 'Taipei,TW',
  '香港': 'Hong Kong,HK',
  '澳门': 'Macau,MO'
};

export function translateCityName(city: string): string {
  const trimmedCity = city.trim();
  
  if (cityMap[trimmedCity]) {
    return cityMap[trimmedCity];
  }
  
  if (/^[a-zA-Z\s,-]+$/.test(trimmedCity)) {
    return trimmedCity;
  }
  
  return `${trimmedCity},CN`;
}