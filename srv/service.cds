using {db as dbx} from '../db/schema';

service MatAdmin {

    entity Mproduct as projection on dbx.Mproduct;
    entity Dproduct as projection on dbx.Dproduct;
    entity NewProd  as projection on dbx.NewProd;
    entity SmatType as projection on dbx.SmatType;


}


service MatApi {

    entity Mproduct as projection on dbx.Mproduct;
    entity Dproduct as projection on dbx.Dproduct;
    entity NewProd  as projection on dbx.NewProd;
    entity SmatType as projection on dbx.SmatType

}


annotate MatAdmin.Mproduct with @odata.draft.enabled;

annotate MatAdmin.Mproduct with {

    plant     @title: 'Plant';
    matl_no   @title: 'Material Number';
    matl_desc @title: 'Material Description';
    date      @title: 'Date';
};

annotate MatAdmin.Dproduct with @odata.draft.enabled;

annotate MatAdmin.Dproduct with {

    plant         @title: 'Plant';
    matl_no       @title: 'Material Number';
    scustomer     @title: 'Customer';
    scust_product @title: 'Customer Material Number';
    smat_type     @title: 'Material Type';
    sprt_type     @title: 'Part Type';
    die_gross     @title: 'Die Gross';
    version       @title: 'Version';
    active        @title: 'Active';
    sprt_spec     @title: 'Part Specification';
};


annotate MatAdmin with @(requires: 'Admin');

// annotate MatApi with @(requires: 'system-user');
