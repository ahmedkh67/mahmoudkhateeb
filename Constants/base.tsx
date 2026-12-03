// Residential Cultural Commercial & Offices Hospitality Healthcare Educational Religious


export interface Project { 
    id: number ; 
    Category : "BALLROOM" | "RESIDENTIAL" | "CULTURAL" | "COMMERCIAL & OFFICES" | "HOSPILATITY" | "HEALTHCARE" | "EDUCATIONAL" | "RELIGIOUS" | "COFFEE" | "HOTELS" | "VILLA" ;
    title : string ; 
    Photo : string ; 
    dis : string ;  
    date : number | string ; 
    extraPics? : {
        pic: string, 
        dis?: string
    }[] ; 
}

export const MiddleText = "I'M AN ARCHITECTURAL ENGINEER WITH EXPERIENCE WITHIN SEVERAL INDUSTRIES. I HAVE EXPERIENCE DEVELOPING ORIGINATIVE PROPOSALS THAT UTILIZE VARIOUS DESIGN METHODS, SUCH AS ( TOURIST HOTELS, COMMERCIAL AND RESIDENTIAL PROJECTS, ETC.. )."

export const Projects: Project[] = [
    {
        id: 1, Category: "RELIGIOUS" , title : "Project01",
        Photo : '/BACHGROUND0N0.jpg' , dis : "Design Philosophy: The design of this mosque presents a contemporary and innovative interpretation of traditional Islamic architecture. Rather than replicating classical elements literally, the architect captures their essence and reformulates them using a modern geometric language and advanced materials. The result is a structure that harmonizes spiritual reverence with contemporary dynamism.",
        date: '12/1/4',
        extraPics: [{pic:'/22.jpg' , dis :"Facade and Massing (Geometric Form & Composition) The entire design relies on a unified, repetitive geometric module—specifically, an elongated, pointed hexagonal form. This unit is not merely a superficial ornament; it serves as the foundational skeleton upon which the entire mass of the mosque is constructed.The facade consists of a progressive repetition of these geometric units in varying sizes. This composition creates a powerful visual rhythm along the main road. The units cluster to form the main prayer hall, rising gradually to create a central peak that mimics the visual impact of a traditional dome through a linear, faceted approach." }
                ]
    
    },
//   {
//    id: 2, Category : "RELIGIOUS" , title : "shotsmosque2",
//    Photo : '/shots1.jpg' , dis : "The design represents a synthesis of traditional Islamic principles and modern architectural language, emphasizing community integration and climate-sensitive design. This project serves not just as a prayer hall but as a community core. Its architecture achieves religious and cultural identification through subtle reinterpretations of traditional motifs (integrated minaret, geometric screens, calligraphy) rather than copying historical forms, while its heavy massing and shading elements demonstrate a climate-conscious design approach."
//    ,date : '23/4/20',
//    extraPics : [{
//        pic: '/shots2.jpg' , dis: "The structure is composed of rectilinear, block-like volumes arranged in an L-shaped configuration, defining two main facades that interface with the community parkland. The overall profile is low and horizontally oriented, which, combined with the extensive surrounding landscape, creates a welcoming and integrated appearance rather than an imposing, monumental one. The masses use clean, flat roofs, consistent with a modern aesthetic." ,
//        },
//        {pic: '/shots3.jpg'},
//        {pic: '/shots4.jpg'},
//        {pic: '/shots5.jpg'},
//        {pic: '/shots6.jpg'},
//    
//    ]
//   },
   {
    id: 2, Category: "RESIDENTIAL" , title : "Project02" , 
    Photo : '/BACHGROUND000.jpg' , dis : "This residential building represents an apartment block. Its design ethos sits firmly at the intersection of Contemporary Minimalist Architecture and Neo-Traditional Regionalism at Aseer region." ,
    date : "13/4/22" ,
    extraPics : [ 
        {pic : '/1768898431242.jpg', dis:"Thise architecture style avoids the sterility of total glass-and-steel modernism, opting instead for a solid-void relationship that honors regional privacy needs and climate demands. Through smart vertical articulation, deep window reveals, and a sophisticated earth-toned palette, it achieves a luxurious, timeless, and culturally grounded residential identity." },
        {pic : '/1768898428034.jpg', dis:""},
        {pic : '/1768898428150.jpg', dis:""},
        {pic : '/1768898427655.jpg', dis:""},

    ]
    }, 
   {
    id: 3, Category: "COMMERCIAL & OFFICES" , title : "Project03" , 
    Photo : '/BACHGROUND00N.jpg' , dis : "This project represents a seven story hotel building characterized by a Contemporary Expressionist facade. The design utilizes a powerful interplay of heavy, solid masonry elements and lightweight, transparent glass, creating a landmark structure tailored for an urban environment. The building's massing is inherently vertical, anchoring a prominent corner lot. While it reads as a solid rectangular block from a distance, closer inspection reveals a deeply articulated facade that breaks the building into narrower vertical sections." ,
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/1774449923022.jpg', dis: "The exterior is dominated by massive, semi-circular stone columns or vertical fins. These fins project outwards from the glass curtain wall. Architecturally, they function as macro-scale sun-shading devices (louvers) that block angled solar radiation, reducing the building's cooling load while maintaining views."},
        {pic : '/1774449922826.jpg', dis: "By utilizing structural stone fins as both a visual rhythm and a functional sun-shield, the designe created a building that looks bold and sculptural while remaining highly practical for sun-drenched urban climates."},
        {pic : '/1774449921567.jpg' , dis :""},

        ]
    }, 
//   {
//    id: 4, Category: "COMMERCIAL & OFFICES" , title : "Project03" , 
//    Photo : '/1774449921459.jpg' , dis : "This project represents a seven story hotel building characterized by a Contemporary Expressionist facade. The design utilizes a powerful interplay of heavy, solid masonry elements and lightweight, transparent glass, creating a landmark structure tailored for an urban environment. The building's massing is inherently vertical, anchoring a prominent corner lot. While it reads as a solid rectangular block from a distance, closer inspection reveals a deeply articulated facade that breaks the building into narrower vertical sections." ,
//    date : "3/7/24" ,
//    extraPics : [ 
//        {pic : '/1774449923022.jpg', dis: "The exterior is dominated by massive, semi-circular stone columns or vertical fins. These fins project outwards from the glass curtain wall. Architecturally, they function as macro-scale sun-shading devices (louvers) that block angled solar radiation, reducing the building's cooling load while maintaining views."},
//        {pic : '/1774449922826.jpg', dis: "By utilizing structural stone fins as both a visual rhythm and a functional sun-shield, the designe created a building that looks bold and sculptural while remaining highly practical for sun-drenched urban climates."},
//        {pic : '/1774449921567.jpg' , dis :""},
//
//        ]
//    }, 
 {
    id: 4, Category: "BALLROOM" , title : "Project04" , 
    Photo : '/BACHGROUNDH.jpg' , dis: "",
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/01H.jpg', dis: ""},
        {pic : '/02H.jpg', dis: ""},
        {pic : '/03H.jpg' , dis :""},

        ]
    }, 
 {
    id: 5, Category: "COFFEE" , title : "Project05" , 
    Photo : '/BACHGROUNDF.jpg' , dis: "",
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/00F.jpg', dis: ""},
        {pic : '/001F.jpg', dis: ""},
        {pic : '/01F.jpg' , dis :""},
        {pic : '/02F.jpg', dis: ""},
        {pic : '/03F.jpg', dis: ""},
        {pic : '/04F.jpg' , dis :""},
        {pic : '/05F.jpg', dis: ""},
        {pic : '/06F.jpg', dis: ""},
        {pic : '/07F.jpg' , dis :""},
        {pic : '/08F.jpg' , dis :""},
        {pic : '/09F.jpg' , dis :""},
        {pic : '/10F.jpg' , dis :""},
        {pic : '/11F.jpg' , dis :""},

        ]
    }, 
 {
    id: 6, Category: "COMMERCIAL & OFFICES" , title : "Project06" , 
    Photo : '/BACHGROUNDC.jpg' , dis: "",
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/00C.jpg', dis: ""},
        {pic : '/001C.jpg', dis: ""},
        {pic : '/01C.jpg' , dis :""},
        {pic : '/02C.jpg', dis: ""},
        {pic : '/03C.jpg', dis: ""},
        {pic : '/04C.jpg' , dis :""},
        {pic : '/05C.jpg', dis: ""},
        {pic : '/06C.jpg', dis: ""},
        {pic : '/07C.jpg' , dis :""},
        {pic : '/08C.jpg' , dis :""},
        {pic : '/09C.jpg' , dis :""},
        {pic : '/10C.jpg' , dis :""},
        {pic : '/11C.jpg' , dis :""},
        {pic : '/12C.jpg' , dis :""},
        {pic : '/13C.jpg' , dis :""},
        {pic : '/14C.jpg' , dis :""},
        {pic : '/15C.jpg' , dis :""},
        {pic : '/16C.jpg' , dis :""},
        {pic : '/17C.jpg' , dis :""},
        {pic : '/18C.jpg' , dis :""},

        ]
    }, 
     {
    id: 7, Category: "COMMERCIAL & OFFICES" , title : "Project07" , 
    Photo : '/BACHGROUNDCC.jpg' , dis: "",
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/01CC.jpg', dis: ""},
        {pic : '/02CC.jpg', dis: ""},
        {pic : '/03CC.jpg' , dis :""},

        ]
    }, 
     {
    id: 8, Category: "HOTELS" , title : "Project08" , 
    Photo : '/BACHGROUNDO.jpg' , dis: "",
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/01O.jpg', dis: ""},
        {pic : '/02O.jpg', dis: ""},
        {pic : '/03O.jpg' , dis :""},
        {pic : '/04O.jpg' , dis :""},

        ]
    }, 
    
     {
    id: 9, Category: "HOTELS" , title : "Project09" , 
    Photo : '/BACHGROUNDD.jpg' , dis: "",
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/01D.jpg', dis: ""},
        {pic : '/02D.jpg', dis: ""},
        {pic : '/03D.jpg' , dis :""},
        {pic : '/04D.jpg' , dis :""},
        {pic : '/05D.jpg', dis: ""},
        {pic : '/06D.jpg', dis: ""},
        {pic : '/07D.jpg' , dis :""},
        {pic : '/08D.jpg' , dis :""},
        {pic : '/09D.jpg', dis: ""},
        {pic : '/10D.jpg', dis: ""},
        {pic : '/11D.jpg' , dis :""},

        ]
    }, 
     {
    id: 10, Category: "RESIDENTIAL" , title : "Project10" , 
    Photo : '/BACHGROUNDS.jpg' , dis: "",
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/01S.jpg', dis: ""},
        {pic : '/02S.jpg', dis: ""},
        {pic : '/03S.jpg' , dis :""},
        {pic : '/04S.jpg' , dis :""},
        {pic : '/05S.jpg', dis: ""},
        {pic : '/06S.jpg', dis: ""},
        {pic : '/07S.jpg' , dis :""},
        ]
    }, 
    
     {
    id: 11, Category: "RESIDENTIAL" , title : "Project11" , 
    Photo : '/BACHGROUNDG.jpg' , dis: "",
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/01G.jpg', dis: ""},
        {pic : '/02G.jpg', dis: ""},
        {pic : '/03G.jpg' , dis :""},
        {pic : '/04G.jpg' , dis :""},
        {pic : '/05G.jpg', dis: ""},
        ]
    }, 
     {
    id: 12, Category: "VILLA" , title : "Project12" , 
    Photo : '/BACHGROUNDV.jpg' , dis: "",
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/00V.jpg', dis: ""},
        {pic : '/001V.jpg', dis: ""},
        {pic : '/01V.jpg' , dis :""},
        {pic : '/02V.jpg' , dis :""},
        ]
    }, 
    
] ; 

{ /* export type Filter = "ALL" | "RESIDENTIAL" | "COMMERTIAL" | "AGRICULTURE" ; */} 

export const FilterCategories = ["ALL", ...new Set(Projects.map(item => item.Category))]
