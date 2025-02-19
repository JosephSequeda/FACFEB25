export interface FirmaInt {
    created_at: Date;
    userId: string;
    name: string;
    data: BinaryData;
    path: string;
    mimetype: string;
    size: number;
    __v: number;
  }
  
  interface BinaryData {
    $binary: {
      base64: string;
      subType: string;
    };
  }
  