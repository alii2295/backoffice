import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeForfaitInternetComponent } from './type-forfait-internet.component';

describe('TypeForfaitInternetComponent', () => {
  let component: TypeForfaitInternetComponent;
  let fixture: ComponentFixture<TypeForfaitInternetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeForfaitInternetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypeForfaitInternetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
