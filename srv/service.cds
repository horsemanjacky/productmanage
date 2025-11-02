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


annotate MatAdmin.Mproduct with @Odata.DraftEnabled: true;


annotate MatAdmin with @(requires: 'Admin');

annotate MatApi with @(requires: 'system-user');
