import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeForfaitMobileComponent } from './type-forfait-mobile.component';

describe('TypeForfaitMobileComponent', () => {
  let component: TypeForfaitMobileComponent;
  let fixture: ComponentFixture<TypeForfaitMobileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeForfaitMobileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypeForfaitMobileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
