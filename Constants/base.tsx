// Residential Cultural Commercial & Offices Hospitality Healthcare Educational Religious


export interface Project { 
    id: number ; 
    Category : "RESIDENTIAL" | "CULTURAL" | "COMMERCIAL & OFFICES" | "HOSPILATITY" | "HEALTHCARE" | "EDUCATIONAL" | "RELIGIOUS" ;
    title : string ; 
    Photo : string ; 
    dis : string ;  
    date : number | string ; 
    extraPics? : {
        pic: string, 
        dis?: string
    }[] ; 
}

export const MiddleText = "I am a passionate Architect dedicated to designing a diverse range of architectural projects. My focus lies in transforming ideas into visually stunning and functional realities. By creating compelling architectural concepts, I ensure that every space not only meets the client’s goals but also delivers an unforgettable experience for visitors."

export const Projects: Project[] = [
    {
        id: 1, Category: "RELIGIOUS" , title : "Project01",
        Photo : '/11.jpg' , dis : "Design Philosophy: The design of this mosque presents a contemporary and innovative interpretation of traditional Islamic architecture. Rather than replicating classical elements literally, the architect captures their essence and reformulates them using a modern geometric language and advanced materials. The result is a structure that harmonizes spiritual reverence with contemporary dynamism.",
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
    id: 3, Category: "RESIDENTIAL" , title : "Project02" , 
    Photo : '/1768898427620.jpg' , dis : "This residential building represents an apartment block. Its design ethos sits firmly at the intersection of Contemporary Minimalist Architecture and Neo-Traditional Regionalism at Aseer region." ,
    date : "13/4/22" ,
    extraPics : [ 
        {pic : '/1768898431242.jpg', dis:"Thise architecture style avoids the sterility of total glass-and-steel modernism, opting instead for a solid-void relationship that honors regional privacy needs and climate demands. Through smart vertical articulation, deep window reveals, and a sophisticated earth-toned palette, it achieves a luxurious, timeless, and culturally grounded residential identity." },
        {pic : '/1768898428034.jpg', dis:""},
        {pic : '/1768898428150.jpg', dis:""},
        {pic : '/1768898427655.jpg', dis:""},

    ]
    }, 
   {
    id: 4, Category: "COMMERCIAL & OFFICES" , title : "Project03" , 
    Photo : '/1774449921459.jpg' , dis : "This project represents a seven story hotel building characterized by a Contemporary Expressionist facade. The design utilizes a powerful interplay of heavy, solid masonry elements and lightweight, transparent glass, creating a landmark structure tailored for an urban environment. The building's massing is inherently vertical, anchoring a prominent corner lot. While it reads as a solid rectangular block from a distance, closer inspection reveals a deeply articulated facade that breaks the building into narrower vertical sections." ,
    date : "3/7/24" ,
    extraPics : [ 
        {pic : '/1774449923022.jpg', dis: "The exterior is dominated by massive, semi-circular stone columns or vertical fins. These fins project outwards from the glass curtain wall. Architecturally, they function as macro-scale sun-shading devices (louvers) that block angled solar radiation, reducing the building's cooling load while maintaining views."},
        {pic : '/1774449922826.jpg', dis: "By utilizing structural stone fins as both a visual rhythm and a functional sun-shield, the designe created a building that looks bold and sculptural while remaining highly practical for sun-drenched urban climates."},
        {pic : '/1774449921567.jpg' , dis :""},

        ]
    }, 
] ; 

{ /* export type Filter = "ALL" | "RESIDENTIAL" | "COMMERTIAL" | "AGRICULTURE" ; */} 

export const FilterCategories = ["ALL", ...new Set(Projects.map(item => item.Category))]
