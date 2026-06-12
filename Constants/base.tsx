
export interface Project { 
    id: number ; 
    Category : "RESIDENTIAL" | "COMMERTIAL" | "AGRICULTURE";
    title : string ; 
    Photo : string ; 
    dis : string ;  
    date : number | string ; 
    extraPics? : {
        pic: string, 
        dis?: string
    }[] ; 
    extraDis? : string[]
}

export const MiddleText = "The studio creates extraordinary contemporary spaces, perfectly rooted in unique settings: on the shores of Lake Annecy, atop the peaks of Courchevel, or facing the ocean in Biarritz… In breathtaking environments where nature defines the exceptional, technique supports inspiration to imagine the impossible."

export const Projects: Project[] = [
    {
        id: 1, Category: "AGRICULTURE" , title : "BinKhalidMosque",
        Photo : '/1736163047904.jpg' , dis : " wdwdwdseefeerdfew wdwdwdseef eerdfe wwdwdw dse efe wdwdw dseefeerdfew wdwdwd seefeerd few wdwdwdsee feerdf wwdwdwdseef eerdfew wdwd w dseefeerd fewwdwdwdseef eerdffew ", date: '12/1/4',
        extraPics: [{pic:'/1755069261343.jpg' , dis :"wdsawdewqoeiwqieoqw ujeiqwuioeuqwioewq jeiwqjeioqjwieojqwieqwj iejqwij eiwqjeiqwiejiqwjeijqw ijeqwij ioqw" },{pic:'/1755069275163.jpg', dis: ''}] , 
        extraDis: ["wdwdw3432f23f223", "13213123121231231231231231"]
    
    },
   {
        id: 2, Category: "AGRICULTURE" , title : "Hotel22",
        Photo : '/1736163047904.jpg' , dis : " wdwdwdseefeerdfew wdwdwdseef eerdfe wwdwdw dse efe wdwdw dseefeerdfew wdwdwd seefeerd few wdwdwdsee feerdf wwdwdwdseef eerdfew wdwd w dseefeerd fewwdwdwdseef eerdffew ", date: '12/1/4',
        extraPics: [{pic:'/1755069261343.jpg' , dis :"wdsawd" },{pic:'/1755069275163.jpg', dis: '7284723847287482394'}] , 
        extraDis: ["wdwdw3432f23f223", "13213123121231231231231231"]
    
    },
    {
        id: 3, Category: "AGRICULTURE" , title : "hotel33",
        Photo : "/1755069261343.jpg" , dis : "wdwdwdseefeerdfew", date: 12/1/4
    },
    {
        id: 4, Category: "AGRICULTURE" , title : "hotel44",
        Photo : "Dwd" , dis : "wdwdwdseefeerdfew", date: 12/1/4
    },
    {
        id: 5, Category: "AGRICULTURE" , title : "hotel55",
        Photo : "Dwd" , dis : "wdwdwdseefeerdfew", date: 12/1/4
    },
    {
        id: 6, Category: "AGRICULTURE" , title : "hotel66",
        Photo : "Dwd" , dis : "wdwdwdseefeerdfew", date: 12/1/4
    },
    {
        id: 7, Category: "AGRICULTURE" , title : "hotel77",
        Photo : "Dwd" , dis : "wdwdwdseefeerdfew", date: 12/1/4
    },
    {
        id: 8, Category: "AGRICULTURE" , title : "hotel88",
        Photo : "Dwd" , dis : "wdwdwdseefeerdfew", date: 12/1/4
    },
    {
        id: 9, Category: "COMMERTIAL", title : "hotel99",
        Photo : "Dwd" , dis : "wdwdwdseefeerdfew", date: 12/1/4
    },
    
] ; 

{ /* export type Filter = "ALL" | "RESIDENTIAL" | "COMMERTIAL" | "AGRICULTURE" ; */} 

export const FilterCategories = ["ALL", ...new Set(Projects.map(item => item.Category))]
