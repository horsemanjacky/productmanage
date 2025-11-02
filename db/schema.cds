namespace db;

using {managed} from '@sap/cds/common';


entity Mproduct {
    key plant     : String(4);
    key matl_no   : String(20);
        matl_desc : String(40);
        date      : DateTime;
}

entity Dproduct : managed {
    key plant         : String(4);
    key matl_no       : String(20);
        scustomer     : String(10);
        scust_product : String(30);
        smat_type     : Association to one SmatType;
        sprt_type     : String(4);
        die_gross     : Decimal(10, 3);
        version       : Integer;
        active        : Boolean;
        sprt_spec     : String(200);
}

entity NewProd {

    key plant : String(4);
        email : String(50);

}





entity SmatType {
    key code : smarttypeT
}


type smarttypeT : String(10) enum {
    Wafer客供品 = 'ZCON';
    物料客供品 = 'ZCRH';
    物料 = 'ZERS';
    成品 = 'ZFIN';
    虛擬階包材 = 'ZPPK';
    原料 = 'ZROH';
    委外成品 = 'ZSFN';
    治具自購 = 'ZTOL';
    虛擬階原料 = 'ZPRH';
};
