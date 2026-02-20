import {DataProvider, GetListParams, GetListResponse,BaseRecord} from "@refinedev/core";

// Mock Subject Interface
export interface Subject extends BaseRecord {
    id: string | number;
    code: string;
    name: string;
    department: string;
    description: string;
}

// Mock subject data for three university courses
const mockSubjects: Subject[] = [
    {
        id: 1,
        code: 'CS101',
        name: 'Introduction to Computer Science',
        department: 'CS',
        description: 'Foundational course covering programming basics, algorithms, and computational thinking. Students will learn fundamental programming concepts and problem-solving techniques.'
    },
    {
        id: 2,
        code: 'MATH201',
        name: 'Calculus II',
        department: 'Mathematics',
        description: 'Advanced calculus course focusing on integration techniques, differential equations, and sequences. Essential for STEM majors and provides tools for advanced mathematical analysis.'
    },
    {
        id: 3,
        code: 'PHY150',
        name: 'Physics: Mechanics and Thermodynamics',
        department: 'Physics',
        description: 'Comprehensive study of classical mechanics and thermodynamics. Covers forces, motion, energy, and heat transfer with laboratory experiments and real-world applications.'
    }
];

export const dataProvider : DataProvider = {
    getList: async <TData extends BaseRecord = BaseRecord>({resource}:
    GetListParams): Promise<GetListResponse<TData>>  => {
        if(resource !== 'subjects') return {data: [] as TData[], total: 0};

        return {
            data: mockSubjects as unknown as TData[],
            total: mockSubjects.length
        }
    },

    getOne : async() => {throw new Error('This function not present in mock')},
    create : async() => {throw new Error('This function not present in mock')},
    update: async() => {throw new Error('This function not present in mock')},
    deleteOne : async() => {throw new Error('This function not present in mock')},

    getApiUrl: ()=> '',

}



