import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeTypeForfaitMobileComponent } from './liste-type-forfait-mobile.component';

describe('ListeTypeForfaitMobileComponent', () => {
  let component: ListeTypeForfaitMobileComponent;
  let fixture: ComponentFixture<ListeTypeForfaitMobileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeTypeForfaitMobileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeTypeForfaitMobileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
