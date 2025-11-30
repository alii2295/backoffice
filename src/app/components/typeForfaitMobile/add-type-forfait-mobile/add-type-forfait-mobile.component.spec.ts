import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddTypeForfaitMobileComponent } from './add-type-forfait-mobile.component';

describe('AddTypeForfaitMobileComponent', () => {
  let component: AddTypeForfaitMobileComponent;
  let fixture: ComponentFixture<AddTypeForfaitMobileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTypeForfaitMobileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddTypeForfaitMobileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
