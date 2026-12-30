// Shared by every Dealer Portal prototype. Homes come from the Legacy floor plan library and photo set; folders come from the current legacydealers.com homepage.
const HOMES=[
{"id":"1234-31A","m":"S-12x34-31A","t":"tiny","w":12,"l":34,"b":3,"ba":1,"sf":399.0,"plan":[977,271],"full":1,"ph":[["s-12x34-31a",""]],"name":"Tiny Bungalow"},
{"id":"1234-32A","m":"S-12x34-32A","t":"tiny","w":12,"l":34,"b":3,"ba":2,"sf":399.0,"plan":[1256,352],"full":0,"ph":[["select-s-1234-32a",""]],"name":"Tiny Duplex"},
{"id":"1236-11FLA","m":"S-12x36-11FLA","t":"tiny","w":12,"l":36,"b":1,"ba":1,"sf":419.0,"plan":[982,712],"full":0,"ph":[["select-s-1236-11fla",""]],"name":"Tiny Casita"},
{"id":"1240-11FLA","m":"12x40-11FLA","t":"tiny","w":12,"l":40,"b":1,"ba":1,"sf":418.5,"plan":[975,363],"full":1,"ph":[]},
{"id":"1240-11RB","m":"S-12x40-11RB","t":"tiny","w":12,"l":40,"b":1,"ba":1,"sf":399.79,"plan":[978,323],"full":0,"ph":[["s-12x40-11rb",""]],"name":"Tiny Ranchito"},
{"id":"1244-11A","m":"12x44-11A","t":"tiny","w":12,"l":44,"b":1,"ba":1,"sf":0,"plan":[982,445],"full":0,"ph":[]},
{"id":"1256-21A","m":"12x56-21A","t":"tiny","w":12,"l":56,"b":2,"ba":1,"sf":608.0,"plan":[984,264],"full":1,"ph":[]},
{"id":"1256-55AOF","m":"O-12x56-55AOF","t":"work","w":12,"l":56,"b":5,"ba":5,"sf":608.0,"plan":[1254,354],"full":0,"ph":[],"hud":"Non-HUD"},
{"id":"1264-22A","m":"12x64-22A","t":"tiny","w":12,"l":64,"b":2,"ba":2,"sf":698.0,"plan":[1256,304],"full":0,"ph":[]},
{"id":"1270-63AOF","m":"O-12x70-63AOF","t":"work","w":12,"l":70,"b":6,"ba":3,"sf":0,"plan":[1254,245],"full":0,"ph":[]},
{"id":"1272-32A","m":"12x72-32A","t":"tiny","w":12,"l":72,"b":3,"ba":2,"sf":795.0,"plan":[984,213],"full":1,"ph":[]},
{"id":"1444-11OFP","m":"S-14x44-11OFP","t":"tiny","w":14,"l":44,"b":1,"ba":1,"sf":462.0,"plan":[984,391],"full":0,"ph":[["s-14x44-11ofp-sub-1","Blue"],["s-14x44-11ofp-retreat","Retreat"],["s-14x44-11ofp-slate-blue","Slate Blue"],["s-14x44-11ofp-dark-brown","Dark Brown"],["s-14x44-11ofp-sub-2","Blue, coastal"],["s-14x44-11ofp-1","Tan, winter"]]},
{"id":"1448-11OFP","m":"14x48-11OFP","t":"tiny","w":14,"l":48,"b":1,"ba":1,"sf":516.0,"plan":[982,518],"full":0,"ph":[]},
{"id":"1456-55AOF","m":"O-14x56-55AOF","t":"work","w":14,"l":56,"b":5,"ba":5,"sf":706.0,"plan":[1254,377],"full":0,"ph":[],"hud":"Non-HUD"},
{"id":"1460-21","m":"S-14x60-21","t":"tiny","w":14,"l":60,"b":2,"ba":1,"sf":0,"plan":0,"full":0,"ph":[["s-1460-21","Winter"]]},
{"id":"1460-21SALT","m":"S-14x60-21SALT","t":"tiny","w":14,"l":60,"b":2,"ba":1,"sf":0,"plan":0,"full":0,"ph":[["s-1460-21salt-winter","Winter"]]},
{"id":"1464-22A","m":"14x64-22A","t":"tiny","w":14,"l":64,"b":2,"ba":2,"sf":815.0,"plan":[982,294],"full":1,"ph":[]},
{"id":"1468-32A","m":"14x68-32A","t":"tiny","w":14,"l":68,"b":3,"ba":2,"sf":869.0,"plan":[1256,347],"full":0,"ph":[]},
{"id":"1644-22AOF","m":"O-16x44-22AOF","t":"work","w":16,"l":44,"b":2,"ba":2,"sf":634.0,"plan":[980,453],"full":0,"ph":[],"hud":"HUD"},
{"id":"1652-11FLA","m":"16x52-11FLA","t":"single","w":16,"l":52,"b":1,"ba":1,"sf":0,"plan":[981,595],"full":0,"ph":[]},
{"id":"1660-11FLPA","m":"16x60-11FLPA","t":"single","w":16,"l":60,"b":1,"ba":1,"sf":723.0,"plan":[975,673],"full":0,"ph":[],"porch":157},
{"id":"1660-21FKA","m":"16x60-21FKA","t":"single","w":16,"l":60,"b":2,"ba":1,"sf":875.0,"plan":[981,274],"full":1,"ph":[]},
{"id":"1660-22A","m":"16x60-22A","t":"single","w":16,"l":60,"b":2,"ba":2,"sf":880.0,"plan":[981,367],"full":1,"ph":[]},
{"id":"1664-32A","m":"16x64-32A","t":"single","w":16,"l":64,"b":3,"ba":2,"sf":0,"plan":[1268,338],"full":0,"ph":[]},
{"id":"1664-32C","m":"S-16x64-32C","t":"single","w":16,"l":64,"b":3,"ba":2,"sf":942.0,"plan":[974,323],"full":1,"ph":[["s-16x64-32c-blue","Blue"],["s-16x64-32c-3","Sage"],["s-16x64-32c","Dark"],["s-16x64-32c-dark","Dark, at dusk"]]},
{"id":"1668-22A","m":"16x68-22A","t":"single","w":16,"l":68,"b":2,"ba":2,"sf":1005.0,"plan":[1255,339],"full":0,"ph":[]},
{"id":"1672-32B","m":"16x72-32B","t":"single","w":16,"l":72,"b":3,"ba":2,"sf":1068.0,"plan":[984,532],"full":0,"ph":[]},
{"id":"1672-32C","m":"16x72-32C","t":"single","w":16,"l":72,"b":3,"ba":2,"sf":1068.0,"plan":[984,262],"full":1,"ph":[]},
{"id":"1676-22.5FLPA","m":"16x76-22.5FLPA","t":"single","w":16,"l":76,"b":2,"ba":2.5,"sf":0,"plan":[1268,325],"full":0,"ph":[]},
{"id":"1676-66AOF","m":"O-16x76-66AOF","t":"work","w":16,"l":76,"b":6,"ba":6,"sf":1125.0,"plan":[1254,331],"full":0,"ph":[],"hud":"Non-HUD"},
{"id":"1680-32A","m":"16x80-32A","t":"single","w":16,"l":80,"b":3,"ba":2,"sf":1193.0,"plan":[992,447],"full":0,"ph":[]},
{"id":"1680-32E","m":"16x80-32E","t":"single","w":16,"l":80,"b":3,"ba":2,"sf":0,"plan":[982,236],"full":1,"ph":[]},
{"id":"1680-32F","m":"16x80-32F","t":"single","w":16,"l":80,"b":3,"ba":2,"sf":1165.0,"plan":[950,238],"full":1,"ph":[]},
{"id":"1680-32FLP","m":"16x80-32FLP","t":"single","w":16,"l":80,"b":3,"ba":2,"sf":1094.0,"plan":[1257,328],"full":0,"ph":[],"porch":94},
{"id":"1680-32H","m":"16x80-32H","t":"single","w":16,"l":80,"b":3,"ba":2,"sf":1193.0,"plan":[982,248],"full":1,"ph":[]},
{"id":"1680-32J","m":"16x80-32J","t":"single","w":16,"l":80,"b":3,"ba":2,"sf":1193.0,"plan":[982,236],"full":1,"ph":[]},
{"id":"1680-32M","m":"16x80-32M","t":"single","w":16,"l":80,"b":3,"ba":2,"sf":1193.0,"plan":[954,270],"full":1,"ph":[]},
{"id":"1680-32N","m":"16x80-32N","t":"single","w":16,"l":80,"b":3,"ba":2,"sf":1193.0,"plan":[983,236],"full":1,"ph":[]},
{"id":"1680-32P","m":"16x80-32P","t":"single","w":16,"l":80,"b":3,"ba":2,"sf":1193.0,"plan":[982,236],"full":1,"ph":[]},
{"id":"1680-33AF","m":"O-16x80-33AF","t":"work","w":16,"l":80,"b":3,"ba":3,"sf":1193.0,"plan":[1255,328],"full":0,"ph":[],"hud":"HUD"},
{"id":"1680-44AOF","m":"O-16x80-44AOF","t":"work","w":16,"l":80,"b":4,"ba":4,"sf":0,"plan":[1256,331],"full":0,"ph":[]},
{"id":"1680-44BOF","m":"O-16x80-44BOF","t":"work","w":16,"l":80,"b":4,"ba":4,"sf":0,"plan":[1256,330],"full":0,"ph":[]},
{"id":"1680-55AOF","m":"O-16x80-55AOF","t":"work","w":16,"l":80,"b":5,"ba":5,"sf":1193.0,"plan":[984,489],"full":0,"ph":[],"hud":"HUD"},
{"id":"1680-55DOF","m":"O-16x80-55DOF","t":"work","w":16,"l":80,"b":5,"ba":5,"sf":1193.0,"plan":[1257,311],"full":0,"ph":[],"hud":"Non-HUD"},
{"id":"1680-55OF","m":"O-16x80-55OF","t":"work","w":16,"l":80,"b":5,"ba":5,"sf":1193.0,"plan":[1256,285],"full":0,"ph":[],"hud":"Non-HUD"},
{"id":"1680-77AOFLT","m":"O-16x80-77AOFLT","t":"work","w":16,"l":80,"b":7,"ba":7,"sf":0,"plan":[1280,304],"full":0,"ph":[["o-1680-77aoflt",""]]},
{"id":"1680-77OF","m":"O-16x80-77OF","t":"work","w":16,"l":80,"b":7,"ba":7,"sf":1193.0,"plan":[979,246],"full":1,"ph":[],"hud":"Non-HUD"},
{"id":"1684-32B","m":"16x84-32B","t":"single","w":16,"l":84,"b":3,"ba":2,"sf":1227.0,"plan":[959,205],"full":0,"ph":[]},
{"id":"1684-42A","m":"16x84-42A","t":"single","w":16,"l":84,"b":4,"ba":2,"sf":1256.0,"plan":[983,224],"full":1,"ph":[]},
{"id":"1864-22A","m":"18x64-22A","t":"single","w":18,"l":64,"b":2,"ba":2,"sf":1050.0,"plan":[1280,402],"full":0,"ph":[]},
{"id":"1868-32A","m":"18x68-32A","t":"single","w":18,"l":68,"b":3,"ba":2,"sf":1125.0,"plan":[1255,382],"full":0,"ph":[]},
{"id":"1876-55AOF","m":"O-18x76-55AOF","t":"work","w":18,"l":76,"b":5,"ba":5,"sf":1260.0,"plan":[1256,335],"full":0,"ph":[],"hud":"Non-HUD"},
{"id":"1880-32E","m":"18x80-32E","t":"single","w":18,"l":80,"b":3,"ba":2,"sf":1336.0,"plan":[1256,334],"full":0,"ph":[]},
{"id":"1880-32F","m":"18x80-32F","t":"single","w":18,"l":80,"b":3,"ba":2,"sf":1336.0,"plan":[1256,324],"full":1,"ph":[]},
{"id":"1880-42A","m":"18x80-42A","t":"single","w":18,"l":80,"b":4,"ba":2,"sf":0,"plan":[1258,324],"full":0,"ph":[]},
{"id":"1880-42B","m":"18x80-42B","t":"single","w":18,"l":80,"b":4,"ba":2,"sf":0,"plan":[1258,324],"full":0,"ph":[]},
{"id":"1880-44A","m":"O-18x80-44A","t":"work","w":18,"l":80,"b":4,"ba":4,"sf":1330.0,"plan":[1256,352],"full":0,"ph":[],"hud":"HUD and non-HUD"},
{"id":"1880-55A","m":"O-18x80-55A","t":"work","w":18,"l":80,"b":5,"ba":5,"sf":0,"plan":0,"full":0,"ph":[["o-1880-55a",""]]},
{"id":"1880-64A","m":"O-18x80-64A","t":"work","w":18,"l":80,"b":6,"ba":4,"sf":1336.0,"plan":[1257,341],"full":0,"ph":[],"hud":"HUD"},
{"id":"1880-77OF","m":"O-18x80-77OF","t":"work","w":18,"l":80,"b":7,"ba":7,"sf":1336.0,"plan":[979,266],"full":1,"ph":[],"hud":"Non-HUD"},
{"id":"2448-32A","m":"24x48-32A","t":"multi","w":24,"l":48,"b":3,"ba":2,"sf":1015.0,"plan":[983,555],"full":0,"ph":[]},
{"id":"2464-32FLP","m":"24x64-32FLP","t":"multi","w":24,"l":64,"b":3,"ba":2,"sf":1276.0,"plan":[979,582],"full":0,"ph":[],"porch":107},
{"id":"2468-42A","m":"24x68-42A","t":"multi","w":24,"l":68,"b":4,"ba":2,"sf":1483.0,"plan":[982,392],"full":0,"ph":[]},
{"id":"2856-32FLP","m":"28x56-32FLP","t":"multi","w":28,"l":56,"b":3,"ba":2,"sf":0,"plan":[982,504],"full":0,"ph":[]},
{"id":"2856-42A","m":"28x56-42A","t":"multi","w":28,"l":56,"b":4,"ba":2,"sf":1387.0,"plan":[977,533],"full":0,"ph":[]},
{"id":"3248-32A","m":"32x48-32A","t":"multi","w":32,"l":48,"b":3,"ba":2,"sf":1372.0,"plan":[982,780],"full":0,"ph":[]},
{"id":"3248-32B","m":"32x48-32B","t":"multi","w":32,"l":48,"b":3,"ba":2,"sf":1372.0,"plan":[982,739],"full":1,"ph":[]},
{"id":"3256-32D","m":"32x56-32D","t":"multi","w":32,"l":56,"b":3,"ba":2,"sf":1622.0,"plan":[989,577],"full":0,"ph":[]},
{"id":"3256-32E","m":"32x56-32E","t":"multi","w":32,"l":56,"b":3,"ba":2,"sf":1622.0,"plan":[981,579],"full":0,"ph":[]},
{"id":"3256-42A","m":"32x56-42A","t":"multi","w":32,"l":56,"b":4,"ba":2,"sf":1622.0,"plan":[1000,617],"full":0,"ph":[]},
{"id":"3256-42B","m":"32x56-42B","t":"multi","w":32,"l":56,"b":4,"ba":2,"sf":1622.0,"plan":[982,629],"full":0,"ph":[]},
{"id":"3256-325A","m":"C-32x56-325A","t":"multi","w":32,"l":56,"b":3,"ba":2.5,"sf":0,"plan":0,"full":0,"ph":[["c-3256-325a-winter","Winter"]]},
{"id":"3260-32A","m":"32x60-32A","t":"multi","w":32,"l":60,"b":3,"ba":2,"sf":1746.0,"plan":[982,584],"full":1,"ph":[]},
{"id":"3260-32B","m":"32x60-32B","t":"multi","w":32,"l":60,"b":3,"ba":2,"sf":1746.0,"plan":[980,582],"full":1,"ph":[]},
{"id":"3264-32A","m":"32x64-32A","t":"multi","w":32,"l":64,"b":3,"ba":2,"sf":1865.0,"plan":[983,547],"full":0,"ph":[]},
{"id":"3264-32AP","m":"32x64-32AP","t":"multi","w":32,"l":64,"b":3,"ba":2,"sf":1678.0,"plan":[981,541],"full":1,"ph":[],"porch":134},
{"id":"3264-32B","m":"32x64-32B","t":"multi","w":32,"l":64,"b":3,"ba":2,"sf":1865.0,"plan":[980,546],"full":0,"ph":[]},
{"id":"3264-32BP","m":"32x64-32BP","t":"multi","w":32,"l":64,"b":3,"ba":2,"sf":1678.0,"plan":[978,795],"full":0,"ph":[]},
{"id":"3264-32C","m":"32x64-32C","t":"multi","w":32,"l":64,"b":3,"ba":2,"sf":1865.0,"plan":[1000,520],"full":0,"ph":[]},
{"id":"3272-43B","m":"32x72-43B","t":"multi","w":32,"l":72,"b":4,"ba":3,"sf":2120.0,"plan":[982,767],"full":0,"ph":[]},
{"id":"3272-43A","m":"H-32x72-43A","t":"multi","w":32,"l":72,"b":4,"ba":3,"sf":2120.0,"plan":[992,474],"full":0,"ph":[["h-3272-43a-brick-dust","Brick Dust"]]},
{"id":"3280-42.5A","m":"32x80-42.5A","t":"multi","w":32,"l":80,"b":4,"ba":2.5,"sf":2369.0,"plan":[983,399],"full":1,"ph":[]},
{"id":"3280-42.5B","m":"32x80-42.5B","t":"multi","w":32,"l":80,"b":4,"ba":2.5,"sf":2369.0,"plan":[982,400],"full":1,"ph":[]},
{"id":"3280-84A","m":"O-32x80-84A","t":"work","w":32,"l":80,"b":8,"ba":4,"sf":2369.0,"plan":[982,430],"full":0,"ph":[],"hud":"HUD"},
{"id":"3672-43A","m":"36x72-43A","t":"multi","w":36,"l":72,"b":4,"ba":3,"sf":2380.0,"plan":[984,500],"full":0,"ph":[]},
{"id":"3672-43B","m":"36x72-43B","t":"multi","w":36,"l":72,"b":4,"ba":3,"sf":2380.0,"plan":[983,511],"full":0,"ph":[]}
];
const FOLDERS=[
{
"group": "Show and sell a home",
"items": [
{
"name": "Home Photos",
"url": "https://legacydealers.com/downloads/homephotos",
"desc": "Photos of finished homes, by model.",
"keys": "photo photos picture pictures image images exterior interior"
},
{
"name": "Floorplans",
"url": "https://legacydealers.com/downloads/floorplans/",
"desc": "Drawings to print, post or send.",
"keys": "floorplan floorplans floor plan plans drawing drawings layout blueprint"
},
{
"name": "Home Flyers",
"url": "https://legacydealers.com/downloads/homeflyers/",
"desc": "Flyers for individual homes.",
"keys": "flyer flyers flier handout sheet"
},
{
"name": "Catalogs",
"url": "https://legacydealers.com/downloads/catalog/",
"desc": "The Legacy home catalog.",
"keys": "catalog catalogs catalogue brochure book"
},
{
"name": "Virtual Tours",
"url": "https://legacydealers.com/virtual-tours.html",
"desc": "Walk through a home online.",
"keys": "virtual tour tours 3d walkthrough walkthroughs"
},
{
"name": "Videos",
"url": "https://legacydealers.com/downloads/videos/",
"desc": "Videos to share with buyers.",
"keys": "video videos walkthrough walkthroughs movie clip"
}
]
},
{
"group": "Order and set up",
"items": [
{
"name": "Pricing Order Guides",
"url": "https://legacydealers.com/orderguide/",
"desc": "Prices and options for an order.",
"keys": "price prices pricing order orders guide guides cost options"
},
{
"name": "Decor Board",
"url": "https://legacydealers.com/downloads/decorboard/",
"desc": "Colors and finishes to choose from.",
"keys": "decor board finish finishes cabinet flooring countertop"
},
{
"name": "Utility Drops",
"url": "https://legacydealers.com/downloads/utilitydrops/",
"desc": "Where utilities connect on each home.",
"keys": "utility utilities drop drops water sewer electric electrical plumbing hookup"
},
{
"name": "Forms",
"url": "https://legacydealers.com/downloads/forms/",
"desc": "Paperwork for dealers.",
"keys": "form forms paperwork document documents"
}
]
},
{
"group": "Advertise",
"items": [
{
"name": "Facebook Imagery",
"url": "https://legacydealers.com/downloads/facebook/",
"desc": "Images for Facebook posts.",
"keys": "facebook social post posts instagram ad ads"
},
{
"name": "Logos",
"url": "https://legacydealers.com/downloads/logos/",
"desc": "Legacy logos for ads and signs.",
"keys": "logo logos brand sign signs"
},
{
"name": "Factory Photos",
"url": "https://legacydealers.com/downloads/factoryphotos",
"desc": "Photos from the Legacy plants.",
"keys": "factory plant plants"
},
{
"name": "Park Sales Tools",
"url": "https://legacydealers.com/downloads/parksalestools/",
"desc": "Materials for community sales.",
"keys": "park parks community communities"
},
{
"name": "Legacy Fall Show",
"url": "https://legacydealers.com/downloads/legacyfallshow/",
"desc": "Files from the Legacy Fall Show.",
"keys": "fall show event"
}
]
},
{
"group": "After delivery",
"items": [
{
"name": "Service",
"url": "https://legacydealers.com/downloads/service/",
"desc": "Service information for delivered homes.",
"keys": "service repair warranty maintenance fix"
},
{
"name": "Appliance Manuals",
"url": "https://legacyhousingusa.com/appliances",
"desc": "Manuals for installed appliances.",
"keys": "appliance appliances manual manuals stove fridge refrigerator dishwasher oven washer dryer"
}
]
}
];
const COLORS=[{"name": "Wheat Bread", "hex": "#DFD4CA"}, {"name": "Toasted Pine Nut", "hex": "#DCC6A6"}, {"name": "Conservative Gray", "hex": "#D1D0C6"}, {"name": "Plymouth Gray", "hex": "#D1CBC1"}, {"name": "Aqua Sphere", "hex": "#93B3BE"}, {"name": "Composed", "hex": "#7EA298"}, {"name": "Sycamore Tan", "hex": "#9C8A79"}, {"name": "Slate Blue", "hex": "#7D91B2", "home": "1444-11OFP", "photo": "s-14x44-11ofp-slate-blue"}, {"name": "Retreat", "hex": "#7A8076", "home": "1444-11OFP", "photo": "s-14x44-11ofp-retreat"}, {"name": "Porpoise", "hex": "#6D764F"}, {"name": "Dark Brown", "hex": "#6A5143", "home": "1444-11OFP", "photo": "s-14x44-11ofp-dark-brown"}, {"name": "Brick Dust", "hex": "#6E423E", "home": "3272-43A", "photo": "h-3272-43a-brick-dust"}, {"name": "Legacy Black", "hex": "#2F2F30"}];
